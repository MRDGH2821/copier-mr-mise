import { expect } from "bun:test";
import { cp, mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";

export const providers = ["github", "gitlab", "forgejo"] as const;

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function asRecord(
  value: unknown,
  label = "value"
): Record<string, unknown> {
  if (!isRecord(value)) {
    throw new Error(`Expected ${label} to be an object.`);
  }
  return value;
}

/**
 * Drop hook-injected GIT_* so Copier/git in temp dirs do not touch this
 * worktree.
 */
export function envWithoutGit(): NodeJS.ProcessEnv {
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.startsWith("GIT_")) {
      delete env[key];
    }
  }
  return env;
}

export async function stageTemplate(root: string) {
  const source = join(root, "source");
  await mkdir(source);
  await cp(
    resolve(import.meta.dir, "../copier.yml"),
    join(source, "copier.yml")
  );
  await cp(resolve(import.meta.dir, "../template"), join(source, "template"), {
    recursive: true
  });
  return source;
}

export function renderCopierProject(
  source: string,
  project: string,
  answers: string[]
) {
  const args = [
    "mise",
    "exec",
    "copier@latest",
    "--",
    "copier",
    "copy",
    "--defaults",
    "--skip-tasks"
  ];
  for (const answer of answers) {
    args.push("--data", answer);
  }
  args.push(source, project);
  const result = Bun.spawnSync(args, { env: envWithoutGit() });
  expect(result.exitCode, result.stderr.toString()).toBe(0);
}
