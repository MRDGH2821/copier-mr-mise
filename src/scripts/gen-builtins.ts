import { readdirSync } from "node:fs";
import { resolve } from "node:path";

// Adapted from jdx/hk's generator. This package needs no builtin registry.
const root = resolve(import.meta.dir, "../..");
const pkgDir = resolve(root, "src/hk-hooks");
const output = "src/hk-hooks/MrHkHooks.pkl";
const commandFields = ["check", "check_list_files", "check_diff", "fix"];
const validEffects = new Set(["read", "write", "destructive"]);

const header = `// THIS FILE IS GENERATED: Run 'mise run pkl:gen' to generate.

import "hk:/Config.pkl" as Config

/// Indicator for detecting if a step is relevant to a project
class ProjectIndicator {
  /// Exact file path to check for existence
  file: String?

  /// Glob pattern to match any file
  glob: String?

  /// Whether the glob should match files below the project root
  recursive: Boolean?

  /// Content pattern to grep for (requires file to be set)
  contains: String?

  /// Regular expression matched against each line of the file (requires file to be set)
  contains_regex: String?
}

/// Internal class for annotating steps for documentation generation
class meta extends Annotation {
  /// Category for documentation grouping (e.g., "Sorters", "Config", "Text")
  category: String?

  /// Human-readable description of the step
  description: String?

  /// Project indicators for auto-detection
  project_indicators: Listing<ProjectIndicator>?

  /// mise tools that install the executables the step runs, as \`mise use\` arguments
  mise_tools: List<String>?

  /// Project or documentation URL for tools mise cannot install
  homepage: String?
}

`;

const builtins = readdirSync(resolve(pkgDir, "builtins"))
  .filter((file) => !file.startsWith(".") && file.endsWith(".pkl"))
  .toSorted()
  .map((file) => ({ file, name: file.slice(0, -4).replaceAll("-", "_") }));

// Each literal import loads just one builtin when that step is used.
const imports = builtins.map(
  ({ file, name }) => `${name} = import("builtins/${file}").${name}`
);
const inventory = builtins.map(({ name }) => `  ["${name}"] = ${name}`);

await Bun.write(
  resolve(root, output),
  [
    header + imports.join("\n"),
    "",
    "// Inventory used by the effect check in src/scripts/gen-builtins.ts.",
    "all = new Mapping<String, Config.Step> {",
    ...inventory,
    "}",
    ""
  ].join("\n")
);

const format = Bun.spawnSync(["pkl", "format", "--write", output], {
  cwd: root,
  stdout: "inherit",
  stderr: "inherit"
});
// Pkl may exit 11 when formatting changed the file.
if (format.exitCode !== 0 && format.exitCode !== 11) {
  process.exit(format.exitCode || 1);
}

const result = Bun.spawnSync(
  [
    "pkl",
    "eval",
    output,
    "--format",
    "json",
    "--external-module-reader",
    "hk=hk read"
  ],
  { cwd: root, stderr: "inherit" }
);
if (result.exitCode !== 0) process.exit(result.exitCode || 1);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const parsed: unknown = JSON.parse(result.stdout.toString());
if (!isRecord(parsed) || !isRecord(parsed.all)) {
  throw new Error("Expected pkl eval JSON to contain an object 'all' field.");
}
const missing = Object.entries(parsed.all).flatMap(([name, step]) =>
  commandFields.flatMap((field) => {
    if (!isRecord(step)) return [];
    const command = step[field];
    if (!isRecord(command)) return [];
    const effect = typeof command.effect === "string" ? command.effect : "";
    return !validEffects.has(effect) ? [`${name}.${field}`] : [];
  })
);
if (missing.length) {
  throw new Error(
    `builtin commands missing effects:\n  ${missing.toSorted().join("\n  ")}`
  );
}
