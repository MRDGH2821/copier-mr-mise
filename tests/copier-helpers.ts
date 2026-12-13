import { cp, mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";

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
