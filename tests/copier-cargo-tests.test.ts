import { expect, test } from "bun:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { envWithoutGit, stageTemplate } from "./copier-helpers";

function renderProject(source: string, project: string, data: string[]) {
  const args = [
    "uvx",
    "--from",
    "copier",
    "copier",
    "copy",
    "--defaults",
    "--skip-tasks",
    "--data",
    "q000_project_name=CargoTestsCheck"
  ];
  for (const item of data) {
    args.push("--data", item);
  }
  args.push(source, project);
  const result = Bun.spawnSync(args, { env: envWithoutGit() });
  expect(result.exitCode, result.stderr.toString()).toBe(0);
}

test("Cargo Multiplatform Test is present with its display name only when CLI is on", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cargo-tests-"));
  try {
    const source = await stageTemplate(root);
    const workflowRel = ".github/workflows/cargo-tests.yml";

    for (const buildCli of [false, true]) {
      const project = join(root, `cli-${buildCli}`);
      renderProject(source, project, [
        "q005_use_rust=true",
        `q007_build_cli=${buildCli}`,
        "q010_use_ai=false"
      ]);

      const workflowPath = join(project, workflowRel);
      expect(await Bun.file(workflowPath).exists()).toBe(buildCli);

      if (buildCli) {
        const workflow = await readFile(workflowPath, "utf8");
        expect(workflow).toContain("name: Cargo Multiplatform Test");
        expect(workflow).not.toContain("name: Cargo Tests");
      }
    }
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);
