import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

test("prepare-release skill documents generic PR/tag flow without assuming anodizer", async () => {
  const skill = await readFile(
    resolve(
      import.meta.dir,
      "../plugins/copier-mr-mise/skills/prepare-release/SKILL.md"
    ),
    "utf8"
  );

  expect(skill).toContain("same commit");
  expect(skill.toLowerCase()).toContain("release pr");
  expect(skill).toContain("protected `main`");
  expect(skill.toLowerCase()).toContain("early tag");
  expect(skill.toLowerCase()).toContain("merge commit");
  expect(skill.toLowerCase()).toContain("retarget");
  expect(skill.toLowerCase().includes("anodizer")).toBe(false);
  expect(skill.includes("Rust CLI Release")).toBe(false);
});
