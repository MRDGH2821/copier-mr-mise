import { expect, test } from "bun:test";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

test("syncs root pins and resolves every template-only pin", async () => {
  const root = await mkdtemp(join(tmpdir(), "sync-mise-template-"));
  const script = join(root, "src/scripts/sync-mise-template.ts");
  const template = join(root, "template/.config/mise/config.toml.jinja");

  try {
    await mkdir(join(root, "src/scripts"), { recursive: true });
    await mkdir(join(root, "template/.config/mise"), { recursive: true });
    await mkdir(join(root, ".config/mise"), { recursive: true });
    await mkdir(join(root, "bin"));
    await cp(
      resolve(import.meta.dir, "../src/scripts/sync-mise-template.ts"),
      script
    );
    await writeFile(
      join(root, ".config/mise/config.toml"),
      '[tools]\nbun = "2.0.0"\nhk = { version = "2.1.0", workflow = "release.yml" }\npython = "3.15.2"\n'
    );
    await writeFile(
      template,
      '[tools]\nbun = "1.0.0"\nhk = { version = "1.0.0", workflow = "release.yml" }\npython = "latest"\nnode = "latest"\n{% if use_python %}\nruff = "1.0.0"\n{% endif %}\n"cargo:cargo-edit" = "0.1.0"\n'
    );
    await writeFile(
      join(root, "bin/mise"),
      '#!/bin/sh\ncase "$2" in\n  ruff) printf "3.0.0\\n";;\n  cargo:cargo-edit) printf "0.2.0\\n";;\n  node) printf "24.0.0\\n";;\n  *) exit 1;;\nesac\n',
      { mode: 0o755 }
    );

    const result = Bun.spawnSync(["bun", script], {
      env: { ...process.env, PATH: `${join(root, "bin")}:${process.env.PATH}` }
    });
    expect(result.stderr.toString()).toBe("");
    expect(result.exitCode).toBe(0);
    const synced = await readFile(template, "utf8");
    expect(synced).toContain('bun = "2.0.0"');
    expect(synced).toContain(
      'hk = { version = "2.1.0", workflow = "release.yml" }'
    );
    expect(synced).toContain('python = "3.15.2"');
    expect(synced).toContain('node = "latest"');
    expect(synced).toContain('ruff = "3.0.0"');
    expect(synced).toContain('"cargo:cargo-edit" = "0.2.0"');

    const pinned = Bun.spawnSync(["bun", script, "--pin"], {
      env: { ...process.env, PATH: `${join(root, "bin")}:${process.env.PATH}` }
    });
    expect(pinned.exitCode).toBe(0);
    expect(await readFile(template, "utf8")).toContain('node = "24.0.0"');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("leaves unresolved latest requests while updating other pins", async () => {
  const root = await mkdtemp(join(tmpdir(), "sync-mise-failure-"));
  try {
    for (const dir of [
      "src/scripts",
      "template/.config/mise",
      ".config/mise",
      "bin"
    ]) {
      await mkdir(join(root, dir), { recursive: true });
    }
    const script = join(root, "src/scripts/sync-mise-template.ts");
    const template = join(root, "template/.config/mise/config.toml.jinja");
    await cp(
      resolve(import.meta.dir, "../src/scripts/sync-mise-template.ts"),
      script
    );
    await writeFile(
      join(root, ".config/mise/config.toml"),
      '[tools]\nbun = "2.0.0"\n'
    );
    const original = '[tools]\nbun = "1.0.0"\nruff = "latest"\n';
    await writeFile(template, original);
    await writeFile(join(root, "bin/mise"), "#!/bin/sh\nexit 1\n", {
      mode: 0o755
    });
    const result = Bun.spawnSync(["bun", script, "--pin"], {
      env: { ...process.env, PATH: `${join(root, "bin")}:${process.env.PATH}` }
    });
    expect(result.exitCode).toBe(0);
    expect(result.stderr.toString()).toContain("ruff");
    expect(await readFile(template, "utf8")).toBe(
      '[tools]\nbun = "2.0.0"\nruff = "latest"\n'
    );

    const pinnedOriginal = '[tools]\nbun = "1.0.0"\nruff = "1.0.0"\n';
    await writeFile(template, pinnedOriginal);
    const failed = Bun.spawnSync(["bun", script, "--pin"], {
      env: { ...process.env, PATH: `${join(root, "bin")}:${process.env.PATH}` }
    });
    expect(failed.exitCode).not.toBe(0);
    expect(await readFile(template, "utf8")).toBe(pinnedOriginal);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
