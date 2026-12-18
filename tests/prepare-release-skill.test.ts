import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

test("prepare-release skill documents PR/tag flow and early-tag guidance", async () => {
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
  expect(skill).toContain("Rust CLI Release");
  expect(skill).toContain("v*");
  expect(skill.toLowerCase()).toContain("anodizer auto-tag");
  expect(skill.includes("tag --push")).toBe(true);
});
