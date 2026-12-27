import { expect, test } from "bun:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { asRecord, renderCopierProject, stageTemplate } from "./copier-helpers";

const expectedRustTestPaths = [
  ".cargo/**",
  ".github/workflows/cargo-tests.yml",
  "Cargo.lock",
  "Cargo.toml",
  "benches/**",
  "build.rs",
  "examples/**",
  "src/**",
  "tests/**"
];

function renderProject(source: string, project: string, data: string[]) {
  renderCopierProject(source, project, [
    "q000_project_name=CargoTestsCheck",
    ...data
  ]);
}

test("Cargo Multiplatform Test is present with its display name and restrictive filters only when CLI is on", async () => {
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
          expect(workflow).not.toContain(".config/mise/conf.d/rust.toml");

          const doc = asRecord(Bun.YAML.parse(workflow), workflowRel);
          const onBlock = asRecord(doc.on, `${workflowRel}.on`);
          const pr = asRecord(
            onBlock.pull_request,
            `${workflowRel}.on.pull_request`
          );
          const push = asRecord(onBlock.push, `${workflowRel}.on.push`);
          expect(pr.branches).toEqual(["main", "master", "dev"]);
          expect(pr.paths).toEqual(expectedRustTestPaths);
          expect(push.branches).toEqual(["main", "master", "dev"]);
          expect(push.paths).toEqual(expectedRustTestPaths);
        }
      })
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);
