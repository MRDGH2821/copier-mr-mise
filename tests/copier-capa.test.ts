import { expect, test } from "bun:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import {
  asRecord,
  isRecord,
  providers,
  renderCopierProject,
  stageTemplate
} from "./copier-helpers";

type CapaEntry = {
  id: string;
  path?: string;
  type: string;
  def?: { path?: string; repo?: string };
};

function toEntries(value: unknown): CapaEntry[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isRecord).map((entry) => ({
    id: typeof entry.id === "string" ? entry.id : "",
    path: typeof entry.path === "string" ? entry.path : undefined,
    type: typeof entry.type === "string" ? entry.type : "",
    def: isRecord(entry.def)
      ? {
          path: typeof entry.def.path === "string" ? entry.def.path : undefined,
          repo: typeof entry.def.repo === "string" ? entry.def.repo : undefined
        }
      : undefined
  }));
}

function parseCapaConfig(raw: string) {
  const parsed = asRecord(Bun.YAML.parse(raw), "capa config");
  const agents = asRecord(parsed.agents, "capa.agents");
  const base = asRecord(agents.base, "capa.agents.base");
  return {
    agents: {
      additional: toEntries(agents.additional),
      base: {
        path: typeof base.path === "string" ? base.path : undefined,
        type: typeof base.type === "string" ? base.type : ""
      }
    },
    plugins: toEntries(parsed.plugins),
    rules: toEntries(parsed.rules),
    skills: toEntries(parsed.skills)
  };
}

function renderProject(source: string, project: string, data: string[]) {
  renderCopierProject(source, project, [
    "q000_project_name=CapaCheck",
    ...data
  ]);
}

function ids(entries: { id: string }[]) {
  return entries.map((entry) => entry.id);
}

test("renders a project-local Capa config for each CI provider and AI gate", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-capa-"));
  try {
    const source = await stageTemplate(root);
    const cases = providers.flatMap((ci) =>
      [false, true].flatMap((useTaste) =>
        [false, true].map((useDocs) => ({ ci, useTaste, useDocs }))
      )
    );
    await Promise.all(
      cases.map(async ({ ci, useTaste, useDocs }) => {
        const project = join(root, `${ci}-taste-${useTaste}-docs-${useDocs}`);
        renderProject(source, project, [
          "q010_use_ai=true",
          `q000_ci=${ci}`,
          `q010_use_taste_skill=${useTaste}`,
          `q001_use_docs=${useDocs}`
        ]);

        const configPath = join(project, ".config/capa/config.yaml");
        const config = parseCapaConfig(await readFile(configPath, "utf8"));
        const capaRoot = join(project, ".config/capa");

        expect(config.agents.base).toEqual({
          path: "./instructions/project.md",
          type: "local"
        });
        const additionalPaths = config.agents.additional.map(
          (agent) => agent.path
        );
        const expectedAgents = ["./instructions/template.md"];
        if (useTaste) {
          expectedAgents.push("./instructions/ui-design.md");
        }
        expect(additionalPaths).toEqual(expectedAgents);
        const agentPaths = [config.agents.base.path, ...additionalPaths];
        const agentExists = await Promise.all(
          agentPaths.map((agentPath) =>
            Bun.file(join(capaRoot, agentPath ?? "")).exists()
          )
        );
        for (const [index, agentPath] of agentPaths.entries()) {
          expect(agentPath?.includes("template/.config/capa")).toBe(false);
          expect(agentExists[index]).toBe(true);
        }

        const localRules = config.rules.filter((rule) => rule.type === "local");
        const expectedLocalRules = [
          "./rules/engineering.md",
          "./rules/commits.md",
          "./rules/ai-artifacts.md",
          "./rules/config-directory.md"
        ];
        if (useDocs) {
          expectedLocalRules.push("./rules/versioned-docs.md");
        }
        expect(localRules.map((rule) => rule.path)).toEqual(expectedLocalRules);
        const [configDirRule, readme, ...ruleExists] = await Promise.all([
          readFile(
            join(project, ".config/capa/rules/config-directory.md"),
            "utf8"
          ),
          readFile(join(project, "README.md"), "utf8"),
          ...localRules.map((rule) =>
            Bun.file(join(capaRoot, rule.path ?? "")).exists()
          )
        ]);
        expect(configDirRule).toContain("project-level `.config/`");
        expect(readme.includes("## Recommendations")).toBe(false);
        for (const exists of ruleExists) {
          expect(exists).toBe(true);
        }

        const plugin = config.plugins.find(
          (entry) => entry.id === "copier-mr-mise"
        );
        expect(plugin?.type).toBe("github");
        expect(plugin?.def?.repo).toBe(
          "MRDGH2821/copier-mr-mise::plugins/copier-mr-mise"
        );
        expect(config.skills.filter((skill) => skill.type === "local")).toEqual(
          []
        );
        expect(ids(config.skills).filter((id) => id === "gh")).toEqual(
          ci === "github" ? ["gh"] : []
        );
        expect(ids(config.plugins).includes("glab")).toBe(ci === "gitlab");
        expect(ids(config.plugins).includes("gitlab-pipeline-watch")).toBe(
          ci === "gitlab"
        );
        if (ci === "gitlab") {
          const watch = config.plugins.find(
            (entry) => entry.id === "gitlab-pipeline-watch"
          );
          expect(watch?.def?.repo).toBe(
            "gitlab-org/ai/skills::.claude-plugin/plugins/gitlab-pipeline-watch"
          );
        }
        expect(ids(config.plugins).includes("taste-skill")).toBe(useTaste);
        expect(ids(config.skills).includes("documentation-writer")).toBe(false);
        expect(ids(config.skills).includes("docs-guard")).toBe(false);
        expect(ids(config.skills).includes("technical-writing-pro-max")).toBe(
          useDocs
        );
        expect(ids(config.skills).includes("accuracy-verifier")).toBe(useDocs);
        const router = config.skills.find(
          (skill) => skill.id === "technical-writing-pro-max"
        );
        if (useDocs) {
          expect(router?.type).toBe("github");
          expect(router?.def?.repo).toBe(
            "meharshit/technical-writing-pro-max-skill::skills/technical-writing-pro-max"
          );
        } else {
          expect(router).toBeUndefined();
        }

        const refTexts = await Promise.all(
          [
            "CONTRIBUTING.md",
            ".config/capa/rules/tooling.md",
            ".config/capa/instructions/project.md",
            ".config/mise/conf.d/ai.toml"
          ].map((relativePath) => readFile(join(project, relativePath), "utf8"))
        );
        for (const text of refTexts) {
          expect(text.includes(".config/capa/config.toml")).toBe(false);
          expect(
            text
              .replaceAll(".config/mega-linter.yml", "")
              .includes(".mega-linter.yml")
          ).toBe(false);
          expect(text.includes(".config/capa/config.yaml")).toBe(true);
        }
        const contributing = await readFile(
          join(project, "CONTRIBUTING.md"),
          "utf8"
        );
        expect(contributing.includes(".config/mega-linter.yml")).toBe(true);
      })
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 600_000);

test("omits the Capa stack when q010_use_ai is disabled", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-capa-off-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "no-ai");
    renderProject(source, project, [
      "q010_use_ai=false",
      "q000_ci=github",
      "q001_use_docs=true"
    ]);
    expect(
      await Bun.file(join(project, ".config/capa/config.yaml")).exists()
    ).toBe(false);
    expect(
      await Bun.file(
        join(project, ".agents/skills/technical-writing-pro-max")
      ).exists()
    ).toBe(false);
    expect(await Bun.file(join(project, ".agents/skills")).exists()).toBe(
      false
    );
    expect(await Bun.file(join(project, "AGENTS.md")).exists()).toBe(false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("q005_use_rust renders Cargo.toml and starter src/main.rs without src/lib.rs", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-rust-"));
  try {
    const source = await stageTemplate(root);
    const rustCases = [false, true].flatMap((useRust) =>
      [false, true].map((buildCli) => ({ useRust, buildCli }))
    );
    await Promise.all(
      rustCases.map(async ({ useRust, buildCli }) => {
        const project = join(root, `rust-${useRust}-cli-${buildCli}`);
        renderProject(source, project, [
          `q005_use_rust=${useRust}`,
          `q007_build_cli=${buildCli}`,
          "q010_use_ai=false"
        ]);
        const mainPath = join(project, "src/main.rs");
        const [cargoExists, mainExists, libExists] = await Promise.all([
          Bun.file(join(project, "Cargo.toml")).exists(),
          Bun.file(mainPath).exists(),
          Bun.file(join(project, "src/lib.rs")).exists()
        ]);
        expect(cargoExists).toBe(useRust);
        expect(mainExists).toBe(useRust);
        if (useRust) {
          const mainSource = await readFile(mainPath, "utf8");
          expect(mainSource).toContain("fn main()");
          expect(mainSource).toContain("println!");
        }
        expect(libExists).toBe(false);
      })
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);
