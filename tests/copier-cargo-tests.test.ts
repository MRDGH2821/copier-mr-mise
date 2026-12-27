import { expect, test } from "bun:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { renderCopierProject, stageTemplate } from "./copier-helpers";

function renderProject(source: string, project: string, data: string[]) {
  renderCopierProject(source, project, [
    "q000_project_name=CargoTestsCheck",
    ...data
  ]);
}

test("Cargo Multiplatform Test is present with its display name only when CLI is on", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cargo-tests-"));
  try {
    const source = await stageTemplate(root);
    const workflowRel = ".github/workflows/cargo-tests.yml";

    await Promise.all(
      [false, true].map(async (buildCli) => {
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
      })
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);
