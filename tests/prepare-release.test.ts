import { expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import { envWithoutGit } from "./copier-helpers";

test("release branch action creates, resumes, and rejects mismatches", async () => {
  const root = await mkdtemp(join(tmpdir(), "prepare-release-"));
  const script = resolve(
    import.meta.dir,
    "../plugins/copier-mr-mise/skills/prepare-release/scripts/branch-action.sh"
  );
  const run = (...cmd: string[]) =>
    Bun.spawnSync(cmd, { cwd: root, env: envWithoutGit() });
  const git = (...args: string[]) => {
    const result = run("git", ...args);
    expect(result.exitCode, result.stderr.toString()).toBe(0);
  };
  const branch = "sam/chore/release-v1.2.3";
  try {
    git("init", "--quiet", "--initial-branch=main");
    git(
      "-c",
      "user.name=Test",
      "-c",
      "user.email=test@example.com",
      "-c",
      "commit.gpgsign=false",
      "-c",
      "core.hooksPath=.no-hooks",
      "commit",
      "--quiet",
      "--allow-empty",
      "-m",
      "initial"
    );

    let result = run("sh", script, branch);
    expect(result.exitCode).toBe(0);
    expect(result.stdout.toString()).toBe("create\n");

    git("switch", "--quiet", "-c", branch);
    result = run("sh", script, branch);
    expect(result.exitCode).toBe(0);
    expect(result.stdout.toString()).toBe("resume\n");

    result = run("sh", script, "sam/chore/release-v1.2.4");
    expect(result.exitCode).not.toBe(0);
    expect(result.stderr.toString()).toContain("does not match");

    result = run("sh", script, "sam/chore/pre-release-v1.2.3-rc.1");
    expect(result.exitCode).not.toBe(0);
    expect(result.stderr.toString()).toContain("does not match");

    git("switch", "--quiet", "main");
    result = run("sh", script, branch);
    expect(result.exitCode).not.toBe(0);
    expect(result.stderr.toString()).toContain("already exists");

    git("switch", "--quiet", "-c", "sam/chore/pre-release-v1.2.3-rc.1");
    result = run("sh", script, "sam/chore/pre-release-v1.2.3-rc.1");
    expect(result.exitCode).toBe(0);
    expect(result.stdout.toString()).toBe("resume\n");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
