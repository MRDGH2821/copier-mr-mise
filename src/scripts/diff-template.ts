import { resolve } from "node:path";

const root = resolve(import.meta.dir, "../..");
const excluded = [
  "template",
  ".git",
  "node_modules",
  ".worktrees",
  "megalinter-reports",
  ".ruff_cache",
  ".rumdl_cache",
  ".ryl_cache"
];
const result = Bun.spawnSync(
  [
    "diff",
    "-rq",
    ...excluded.flatMap((name) => ["-x", name]),
    root,
    resolve(root, "template")
  ],
  { stdout: "inherit", stderr: "inherit" }
);
process.exit(result.exitCode);
