import { cp, mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";

/** Clear git worktree env so subprocesses do not touch the host repo. */
export function withoutGitDirEnv(
  base: NodeJS.ProcessEnv = process.env
): NodeJS.ProcessEnv {
  const env = { ...base };
  delete env.GIT_DIR;
  delete env.GIT_WORK_TREE;
  delete env.GIT_OBJECT_DIRECTORY;
  delete env.GIT_INDEX_FILE;
  delete env.GIT_COMMON_DIR;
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
