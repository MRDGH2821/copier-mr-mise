import { readdir } from "node:fs/promises";
import { join } from "node:path";

export async function listMiseConfigFiles(
  dir: string,
  includeJinja = false
): Promise<string[]> {
  const files = [join(dir, "config.toml")];
  const confDir = join(dir, "conf.d");
  try {
    const entries = await readdir(confDir, { withFileTypes: true });
    for (const entry of entries.toSorted((a, b) =>
      a.name.localeCompare(b.name)
    )) {
      if (
        entry.isFile() &&
        (entry.name.endsWith(".toml") ||
          (includeJinja && entry.name.endsWith(".toml.jinja")))
      ) {
        files.push(join(confDir, entry.name));
      }
    }
  } catch (error) {
    if (
      typeof error !== "object" ||
      error === null ||
      !("code" in error) ||
      error.code !== "ENOENT"
    ) {
      throw error;
    }
  }
  return files;
}
