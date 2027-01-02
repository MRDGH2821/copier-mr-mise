import { readdir, readFile, stat } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";

import { listMiseConfigFiles } from "./mise-config-files";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function exists(path: string): Promise<boolean> {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function readText(path: string): Promise<string> {
  return readFile(path, "utf8");
}

function stripJinjaLines(text: string): string {
  return text
    .split(/\r?\n/)
    .filter((line) => !/^\s*\{%.*%\}\s*$/.test(line))
    .join("\n");
}

function extractSection(markdown: string, headingRegex: RegExp): string {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => headingRegex.test(line));
  if (start === -1) return "";
  const headingLevel = (lines[start].match(/^#+/) ?? [""])[0].length;
  const end = lines.findIndex((line, index) => {
    if (index <= start) return false;
    const match = line.match(/^(#+)\s+/);
    return match !== null && match[1].length <= headingLevel;
  });
  return lines.slice(start + 1, end === -1 ? lines.length : end).join("\n");
}

function parseMarkdownTableRows(section: string): string[][] {
  const lines = section.split(/\r?\n/);
  const rows: string[][] = [];
  let inTable = false;
  let headerSkipped = false;

  for (const raw of lines) {
    const line = raw.trim();
    if (!line.startsWith("|")) {
      if (inTable) break;
      continue;
    }
    const cells = line
      .slice(1, line.endsWith("|") ? -1 : undefined)
      .split("|")
      .map((cell) => cell.trim());
    if (!inTable) {
      inTable = true;
      continue;
    }
    if (!headerSkipped && cells.every((cell) => /^:?-{2,}:?$/.test(cell))) {
      headerSkipped = true;
      continue;
    }
    rows.push(cells);
  }
  return rows;
}

function tableName(cell: string): string {
  return cell.match(/`([^`]+)`/)?.[1] ?? cell.trim();
}

function allBackticks(cell: string): string[] {
  return [...cell.matchAll(/`([^`]+)`/g)].map((match) => match[1]);
}

function diffSets(
  expected: Iterable<string>,
  documented: Iterable<string>,
  label: string,
  sourceLabel: string,
  docLabel: string,
  findings: string[]
): void {
  const exp = new Set(expected);
  const doc = new Set(documented);
  for (const item of [...exp].toSorted()) {
    if (!doc.has(item)) {
      findings.push(
        `[${label}] missing from ${docLabel}: \`${item}\` (present in ${sourceLabel})`
      );
    }
  }
  for (const item of [...doc].toSorted()) {
    if (!exp.has(item)) {
      findings.push(
        `[${label}] stale in ${docLabel}: \`${item}\` (not found in ${sourceLabel})`
      );
    }
  }
}

function addTaskDef(
  tasks: Map<string, Set<string>>,
  name: string,
  def: string
): void {
  let defs = tasks.get(name);
  if (!defs) {
    defs = new Set<string>();
    tasks.set(name, defs);
  }
  defs.add(def);
}

async function loadMiseFileTasks(
  tasksDir: string,
  currentDir: string,
  tasks: Map<string, Set<string>>
): Promise<void> {
  let entries;
  try {
    entries = await readdir(currentDir, { withFileTypes: true });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return;
    }
    throw error;
  }
  await Promise.all(
    entries
      .filter(
        (entry) => !entry.name.startsWith(".") && !entry.name.startsWith("_")
      )
      .map(async (entry) => {
        const fullPath = join(currentDir, entry.name);
        if (entry.isDirectory()) {
          await loadMiseFileTasks(tasksDir, fullPath, tasks);
        } else if (entry.isFile()) {
          const info = await stat(fullPath);
          if ((info.mode & 0o111) === 0) return;
          const name = relative(tasksDir, fullPath).split(sep).join(":");
          addTaskDef(tasks, name, await readText(fullPath));
        }
      })
  );
}

async function loadMiseTasks(
  miseDir: string
): Promise<Map<string, Set<string>>> {
  const tasks = new Map<string, Set<string>>();
  const files = await listMiseConfigFiles(miseDir);

  const fileTexts = await Promise.all(
    files.map(async (file) => ((await exists(file)) ? readText(file) : null))
  );
  for (const text of fileTexts) {
    if (text === null) continue;
    const parsed: unknown = Bun.TOML.parse(text);
    if (!isRecord(parsed) || !isRecord(parsed.tasks)) continue;
    for (const [name, def] of Object.entries(parsed.tasks)) {
      addTaskDef(tasks, name, JSON.stringify(def));
    }
  }
  const tasksDir = join(miseDir, "tasks");
  await loadMiseFileTasks(tasksDir, tasksDir, tasks);
  return tasks;
}

function checkMiseExecNoDeps(
  entries: unknown,
  label: string,
  findings: string[]
): void {
  if (!Array.isArray(entries)) return;
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const command =
      typeof entry === "string"
        ? entry
        : isRecord(entry) && typeof entry.command === "string"
          ? entry.command
          : "";
    if (!command) continue;
    const lines = command.replace(/\\\r?\n/g, "").split(/\r?\n/);
    for (const line of lines) {
      for (const match of line.matchAll(/\bmise\s+exec\b/g)) {
        const start = match.index ?? 0;
        const segment = line
          .slice(start)
          .split(/\s*(?:&&|\|\||;|\|)\s*|\s+--\s+/)[0];
        if (!/(?:^|\s)--no-deps(?:\s|$)/.test(segment)) {
          findings.push(
            `[mise-exec] copier.yml ${label}[${i}] missing --no-deps: ${segment.trim()}`
          );
        }
      }
    }
  }
}

function parseHkGroups(pklText: string): Map<string, Set<string>> {
  const varSteps = new Map<string, Set<string>>();
  for (const match of pklText.matchAll(
    /local\s+(\w+)\s*=\s*new\s+Group\s*\{([\s\S]*?)^\}/gm
  )) {
    const varName = match[1];
    const body = match[2];
    const steps = new Set<string>();
    for (const stepMatch of body.matchAll(/^\s*\["([^"]+)"\]\s*[={]/gm)) {
      steps.add(stepMatch[1]);
    }
    varSteps.set(varName, steps);
  }

  const groups = new Map<string, Set<string>>();
  const mapMatch = pklText.match(
    /^steps\s*=\s*new\s+Mapping<[^>]+>\s*\{([\s\S]*?)^\}/m
  );
  if (mapMatch) {
    for (const entry of mapMatch[1].matchAll(
      /^\s*\["([^"]+)"\]\s*=\s*(\w+)\s*$/gm
    )) {
      const groupName = entry[1];
      const varName = entry[2];
      const steps = varSteps.get(varName);
      if (steps) groups.set(groupName, steps);
    }
  }
  return groups;
}

function parseMrHkBuiltins(pklText: string): string[] {
  const match = pklText.match(
    /^all\s*=\s*new\s+Mapping<[^>]+>\s*\{([\s\S]*?)^\}/m
  );
  if (!match) return [];
  return [...match[1].matchAll(/\["([^"]+)"\]\s*=/g)].map((m) => m[1]);
}

function parseScopesFromToml(text: string): string[] {
  const parsed: unknown = Bun.TOML.parse(stripJinjaLines(text));
  if (!isRecord(parsed) || !Array.isArray(parsed.scopes)) return [];
  return parsed.scopes.filter((s): s is string => typeof s === "string");
}

function extractCapaIds(
  value: unknown
): Array<{ id: string; localPath?: string }> {
  if (!Array.isArray(value)) return [];
  const items: Array<{ id: string; localPath?: string }> = [];
  for (const entry of value) {
    if (!isRecord(entry) || typeof entry.id !== "string") continue;
    const localPath =
      entry.type === "local" && typeof entry.path === "string"
        ? entry.path
        : undefined;
    items.push({ id: entry.id, localPath });
  }
  return items;
}

export async function checkDocs(root: string): Promise<string[]> {
  const findings: string[] = [];

  const copierPath = join(root, "copier.yml");
  const copierOptionsDocPath = join(
    root,
    "docs/content/docs/reference/copier-options.md"
  );
  const toolingDocPath = join(
    root,
    "docs/content/docs/reference/tooling-and-tasks.md"
  );
  const capaDocPath = join(
    root,
    "docs/content/docs/how-to/configure-capa-ai.md"
  );

  // 1-4. copier.yml invariants
  const copierRaw = await readText(copierPath);
  const copier: unknown = Bun.YAML.parse(copierRaw);
  if (!isRecord(copier)) {
    findings.push("[copier] copier.yml did not parse as a mapping");
    return findings;
  }

  const conditionalExcludePaths: string[] = [];
  const rawExcludes = copier["_exclude"];
  const excludes = Array.isArray(rawExcludes) ? rawExcludes : [];
  for (const entry of excludes) {
    if (typeof entry !== "string") continue;
    const match = entry.match(
      /^\{%-?\s*if\s+.+?-?%\}(.+?)\{%-?\s*endif\s*-?%\}$/
    );
    if (!match) continue;
    conditionalExcludePaths.push(match[1].trim());
  }
  const excludeChecks = await Promise.all(
    conditionalExcludePaths.map(async (relPath) => {
      const target = join(root, "template", relPath);
      const present =
        (await exists(target)) || (await exists(`${target}.jinja`));
      return { present, relPath };
    })
  );
  for (const { present, relPath } of excludeChecks) {
    if (!present) {
      findings.push(
        `[exclude-path] conditional _exclude path missing under template/: \`${relPath}\``
      );
    }
  }

  const questions = Object.entries(copier)
    .filter(([key, val]) => {
      if (!key.startsWith("q")) return false;
      return !isRecord(val) || val.ask !== false;
    })
    .map(([key]) => key);

  checkMiseExecNoDeps(copier["_tasks"], "_tasks", findings);
  checkMiseExecNoDeps(copier["_migrations"], "_migrations", findings);

  const copierOptionsDoc = await readText(copierOptionsDocPath);
  const questionRows = parseMarkdownTableRows(
    extractSection(copierOptionsDoc, /^## Template Questions\s*$/)
  );
  const docQuestions = questionRows
    .map((cells) => tableName(cells[0] ?? ""))
    .filter((item): item is string => Boolean(item));
  diffSets(
    questions,
    docQuestions,
    "copier-questions",
    "copier.yml",
    "copier-options.md",
    findings
  );

  const excludeRows = parseMarkdownTableRows(
    extractSection(copierOptionsDoc, /^## Conditional Exclusions/)
  );
  const docExcludePaths: string[] = [];
  for (const cells of excludeRows) {
    const cond = cells[0] ?? "";
    if (/^Always\b/i.test(cond)) continue;
    docExcludePaths.push(
      ...(cells[1] ?? "")
        .split(/,|\s+and\s+/)
        .map(tableName)
        .filter(Boolean)
    );
  }
  diffSets(
    conditionalExcludePaths,
    docExcludePaths,
    "copier-excludes",
    "copier.yml _exclude",
    "copier-options.md",
    findings
  );

  // 5a. mise tasks
  const toolingDoc = await readText(toolingDocPath);
  const templateTasks = await loadMiseTasks(
    join(root, "template/.config/mise")
  );
  const rootTasks = await loadMiseTasks(join(root, ".config/mise"));
  const maintainerTasks = [...rootTasks.entries()]
    .filter(([name, rootDefs]) => {
      const tplDefs = templateTasks.get(name);
      if (!tplDefs) return true;
      for (const def of rootDefs) {
        if (!tplDefs.has(def)) return true;
      }
      return false;
    })
    .map(([name]) => name);

  const docGeneratedTasks = parseMarkdownTableRows(
    extractSection(toolingDoc, /^## Generated Project `mise` Tasks\s*$/)
  )
    .map((cells) => tableName(cells[0] ?? ""))
    .filter((item): item is string => Boolean(item));
  diffSets(
    templateTasks.keys(),
    docGeneratedTasks,
    "mise-tasks-generated",
    "template/.config/mise",
    "tooling-and-tasks.md",
    findings
  );

  const docMaintainerTasks = parseMarkdownTableRows(
    extractSection(toolingDoc, /^## Maintainer `mise` Tasks/)
  )
    .map((cells) => tableName(cells[0] ?? ""))
    .filter((item): item is string => Boolean(item));
  diffSets(
    maintainerTasks,
    docMaintainerTasks,
    "mise-tasks-maintainer",
    ".config/mise",
    "tooling-and-tasks.md",
    findings
  );

  // 5b. mr-hk-hooks builtins
  const mrHkText = await readText(join(root, "src/hk-hooks/MrHkHooks.pkl"));
  const builtins = parseMrHkBuiltins(mrHkText);
  const docBuiltins = parseMarkdownTableRows(
    extractSection(toolingDoc, /^## `mr-hk-hooks` Builtins\s*$/)
  )
    .map((cells) => tableName(cells[0] ?? ""))
    .filter((item): item is string => Boolean(item));
  diffSets(
    builtins,
    docBuiltins,
    "mr-hk-hooks",
    "src/hk-hooks/MrHkHooks.pkl",
    "tooling-and-tasks.md",
    findings
  );

  // 5c. hk step groups
  const hkTemplatePath = join(root, "template/.config/hk.pkl.jinja");
  if (await exists(hkTemplatePath)) {
    const hkGroups = parseHkGroups(await readText(hkTemplatePath));
    const docGroupRows = parseMarkdownTableRows(
      extractSection(toolingDoc, /^## `hk` Step Groups\s*$/)
    );
    const docGroupNames: string[] = [];
    for (const cells of docGroupRows) {
      const name = tableName(cells[0] ?? "");
      if (!name) continue;
      docGroupNames.push(name);
      const expectedSteps = hkGroups.get(name);
      if (expectedSteps) {
        diffSets(
          expectedSteps,
          allBackticks(cells[1] ?? ""),
          `hk-group:${name}`,
          "template/.config/hk.pkl.jinja",
          "tooling-and-tasks.md",
          findings
        );
      }
    }
    diffSets(
      hkGroups.keys(),
      docGroupNames,
      "hk-groups",
      "template/.config/hk.pkl.jinja",
      "tooling-and-tasks.md",
      findings
    );
  } else {
    findings.push(
      "[hk-groups] missing source: `template/.config/hk.pkl.jinja`"
    );
  }

  // 5d. cog.toml scopes
  const rootCogPath = join(root, "cog.toml");
  const templateCogPath = join(root, "template/cog.toml.jinja");
  const rootCogExists = await exists(rootCogPath);
  const templateCogExists = await exists(templateCogPath);
  if (!rootCogExists) {
    findings.push("[cog-scopes] missing source: `cog.toml`");
  }
  if (!templateCogExists) {
    findings.push("[cog-scopes] missing source: `template/cog.toml.jinja`");
  }
  if (rootCogExists && templateCogExists) {
    const rootScopes = parseScopesFromToml(await readText(rootCogPath));
    const templateScopes = parseScopesFromToml(await readText(templateCogPath));
    const allScopes = new Set([...rootScopes, ...templateScopes]);
    const cogSection = extractSection(toolingDoc, /^## Cocogitto/);
    const scopesLine =
      cogSection
        .split(/\r?\n/)
        .find((line) => /^\s*-\s*\*\*Valid scopes\*\*:/i.test(line)) ?? "";
    const docScopes = allBackticks(scopesLine);
    diffSets(
      allScopes,
      docScopes,
      "cog-scopes",
      "cog.toml / template/cog.toml.jinja",
      "tooling-and-tasks.md",
      findings
    );
    const rootOnlyScopes = new Set<string>();
    for (const match of scopesLine.matchAll(
      /`([^`]+)`\s*\(root repository only\)/g
    )) {
      const scope = match[1];
      rootOnlyScopes.add(scope);
      if (!rootScopes.includes(scope)) {
        findings.push(
          `[cog-scopes] root-only scope \`${scope}\` is missing from cog.toml`
        );
      }
      if (templateScopes.includes(scope)) {
        findings.push(
          `[cog-scopes] \`${scope}\` is documented as root-only but also exists in template/cog.toml.jinja`
        );
      }
    }
    for (const scope of docScopes) {
      if (rootOnlyScopes.has(scope)) continue;
      if (rootScopes.includes(scope) && !templateScopes.includes(scope)) {
        findings.push(
          `[cog-scopes] shared scope \`${scope}\` is missing from template/cog.toml.jinja`
        );
      } else if (
        templateScopes.includes(scope) &&
        !rootScopes.includes(scope)
      ) {
        findings.push(
          `[cog-scopes] shared scope \`${scope}\` is missing from cog.toml`
        );
      }
    }
  }

  // 5e. template Capa config
  const capaConfigPath = join(root, "template/.config/capa/config.yaml.jinja");
  if (!(await exists(capaConfigPath))) {
    findings.push(
      "[capa] missing source: `template/.config/capa/config.yaml.jinja`"
    );
  } else {
    const capaRaw = stripJinjaLines(await readText(capaConfigPath));
    const capa: unknown = Bun.YAML.parse(capaRaw);
    if (!isRecord(capa)) {
      findings.push(
        "[capa] template/.config/capa/config.yaml.jinja did not parse as a mapping"
      );
      return findings;
    }

    const capaDir = join(root, "template/.config/capa");
    const localPaths: Array<{ label: string; path: string }> = [];
    if (isRecord(capa.agents)) {
      if (
        isRecord(capa.agents.base) &&
        capa.agents.base.type === "local" &&
        typeof capa.agents.base.path === "string"
      ) {
        localPaths.push({ label: "agents.base", path: capa.agents.base.path });
      }
      if (Array.isArray(capa.agents.additional)) {
        for (const item of capa.agents.additional) {
          if (
            isRecord(item) &&
            item.type === "local" &&
            typeof item.path === "string"
          ) {
            localPaths.push({
              label: `agents.additional.${typeof item.id === "string" ? item.id : "?"}`,
              path: item.path
            });
          }
        }
      }
    }

    const rules = extractCapaIds(capa.rules);
    const plugins = extractCapaIds(capa.plugins);
    const skills = extractCapaIds(capa.skills);
    const servers = extractCapaIds(capa.servers);

    for (const [group, items] of [
      ["rules", rules],
      ["plugins", plugins],
      ["skills", skills],
      ["servers", servers]
    ] as const) {
      for (const item of items) {
        if (item.localPath) {
          localPaths.push({
            label: `${group}.${item.id}`,
            path: item.localPath
          });
        }
      }
    }

    const localPathChecks = await Promise.all(
      localPaths.map(async (lp) => {
        const target = resolve(capaDir, lp.path);
        const rel = relative(capaDir, target);
        const outside =
          rel === ".." || rel.startsWith(`..${sep}`) || isAbsolute(rel);
        return { lp, outside, present: !outside && (await exists(target)) };
      })
    );
    for (const { lp, outside, present } of localPathChecks) {
      if (outside) {
        findings.push(
          `[capa-local-path] ${lp.label} points outside template/.config/capa: ${lp.path}`
        );
      } else if (!present) {
        findings.push(
          `[capa-local-path] ${lp.label} points to missing file: ${lp.path}`
        );
      }
    }

    const rulesDir = join(capaDir, "rules");
    const policyRuleIds: string[] = [];
    if (await exists(rulesDir)) {
      const ruleFiles = await readdir(rulesDir, { withFileTypes: true });
      for (const entry of ruleFiles) {
        if (entry.isFile() && entry.name.endsWith(".md")) {
          policyRuleIds.push(entry.name.slice(0, -3));
        }
      }
    }

    const capaDoc = await readText(capaDocPath);
    const docRules = parseMarkdownTableRows(
      extractSection(capaDoc, /^### Rules\s*$/)
    )
      .map((cells) => tableName(cells[0] ?? ""))
      .filter((item): item is string => Boolean(item));
    diffSets(
      [...rules.map((r) => r.id), ...policyRuleIds],
      docRules,
      "capa-rules",
      "template/.config/capa",
      "configure-capa-ai.md",
      findings
    );

    const docServers = parseMarkdownTableRows(
      extractSection(capaDoc, /^### MCP servers\s*$/)
    )
      .map((cells) => tableName(cells[0] ?? ""))
      .filter((item): item is string => Boolean(item));
    diffSets(
      servers.map((s) => s.id),
      docServers,
      "capa-servers",
      "template/.config/capa/config.yaml.jinja",
      "configure-capa-ai.md",
      findings
    );

    const docPlugins = parseMarkdownTableRows(
      extractSection(capaDoc, /^### Plugins\s*$/)
    )
      .map((cells) => tableName(cells[0] ?? ""))
      .filter((item): item is string => Boolean(item));
    diffSets(
      plugins.map((p) => p.id),
      docPlugins,
      "capa-plugins",
      "template/.config/capa/config.yaml.jinja",
      "configure-capa-ai.md",
      findings
    );

    const docSkills = parseMarkdownTableRows(
      extractSection(capaDoc, /^### Skills\s*$/)
    )
      .map((cells) => tableName(cells[0] ?? ""))
      .filter((item): item is string => Boolean(item));
    diffSets(
      skills.map((s) => s.id),
      docSkills,
      "capa-skills",
      "template/.config/capa/config.yaml.jinja",
      "configure-capa-ai.md",
      findings
    );
  }

  return findings;
}

if (import.meta.main) {
  const root = resolve(import.meta.dir, "../..");
  const findings = await checkDocs(root);
  if (findings.length > 0) {
    console.error(`Documentation drift detected (${findings.length}):`);
    for (const finding of findings) {
      console.error(`  - ${finding}`);
    }
    process.exit(1);
  }
}
