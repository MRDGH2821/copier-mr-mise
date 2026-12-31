import { expect, test } from "bun:test";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

async function copySyncScripts(root: string): Promise<void> {
  await cp(
    resolve(import.meta.dir, "../src/scripts/sync-mise-template.ts"),
    join(root, "src/scripts/sync-mise-template.ts")
  );
  await cp(
    resolve(import.meta.dir, "../src/scripts/mise-config-files.ts"),
    join(root, "src/scripts/mise-config-files.ts")
  );
}

test("syncs root pins and pins template-only tools and latest requests by default", async () => {
  const root = await mkdtemp(join(tmpdir(), "sync-mise-template-"));
  const script = join(root, "src/scripts/sync-mise-template.ts");
  const template = join(root, "template/.config/mise/config.toml");
  const templateGithub = join(root, "template/.config/mise/conf.d/github.toml");
  const templatePython = join(root, "template/.config/mise/conf.d/python.toml");
  const templateRust = join(
    root,
    "template/.config/mise/conf.d/rust.toml.jinja"
  );

  try {
    await mkdir(join(root, "src/scripts"), { recursive: true });
    await mkdir(join(root, "template/.config/mise/conf.d"), {
      recursive: true
    });
    await mkdir(join(root, ".config/mise/conf.d"), { recursive: true });
    await mkdir(join(root, "bin"));
    await copySyncScripts(root);
    await writeFile(
      join(root, ".config/mise/config.toml"),
      '[tools]\nbun = "2.0.0"\nhk = { version = "2.1.0", workflow = "release.yml" }\npython = "3.15.2"\n'
    );
    await writeFile(
      join(root, ".config/mise/conf.d/github.toml"),
      '[tools]\ngh = "2.106.1"\n'
    );
    await writeFile(
      template,
      '[tools]\nbun = "1.0.0"\nhk = { version = "1.0.0", workflow = "release.yml" }\npython = "latest"\nnode = "latest"\n'
    );
    await writeFile(templateGithub, '[tools]\ngh = "2.106.0"\n');
    await writeFile(
      templatePython,
      '[tools]\npython = "3.14.0"\nruff = "1.0.0"\n'
    );
    await writeFile(
      templateRust,
      '[tools]\n"cargo:cargo-edit" = "0.1.0"\n{% if q007_build_cli %}\n"github:tj-smith47/anodizer" = "0.31.0"\n{% endif %}\nrust = { components = ["clippy", "rustfmt"], version = "1.0.0" }\n'
    );
    await writeFile(
      join(root, "bin/mise"),
      '#!/bin/sh\ncase "$2" in\n  ruff) printf "3.0.0\\n";;\n  cargo:cargo-edit) printf "0.2.0\\n";;\n  "github:tj-smith47/anodizer") printf "0.31.2\\n";;\n  rust) printf "1.100.1\\n";;\n  node) printf "24.0.0\\n";;\n  *) exit 1;;\nesac\n',
      { mode: 0o755 }
    );

    const env = {
      ...process.env,
      PATH: `${join(root, "bin")}:${process.env.PATH}`
    };

    const outdated = Bun.spawnSync(["bun", script, "--check"], { env });
    expect(outdated.exitCode).not.toBe(0);
    const outdatedStderr = outdated.stderr.toString();
    expect(outdatedStderr).toContain("bun");
    expect(outdatedStderr).toContain("hk");
    expect(outdatedStderr).toContain("python");
    expect(outdatedStderr).toContain("node");
    expect(outdatedStderr).toContain("gh");
    expect(outdatedStderr).toContain("ruff");
    expect(outdatedStderr).toContain("cargo:cargo-edit");
    expect(outdatedStderr).toContain("github:tj-smith47/anodizer");
    expect(outdatedStderr).toContain("rust");
    expect(await readFile(template, "utf8")).toContain('bun = "1.0.0"');
    expect(await readFile(template, "utf8")).toContain('node = "latest"');

    const result = Bun.spawnSync(["bun", script], { env });
    expect(result.stderr.toString()).toBe("");
    expect(result.exitCode).toBe(0);
    const synced = await readFile(template, "utf8");
    expect(synced).toContain('bun = "2.0.0"');
    expect(synced).toContain(
      'hk = { version = "2.1.0", workflow = "release.yml" }'
    );
    expect(synced).toContain('python = "3.15.2"');
    expect(synced).toContain('node = "24.0.0"');
    expect(await readFile(templateGithub, "utf8")).toContain('gh = "2.106.1"');
    const syncedPython = await readFile(templatePython, "utf8");
    expect(syncedPython).toContain('python = "3.15.2"');
    expect(syncedPython).toContain('ruff = "3.0.0"');
    const syncedRust = await readFile(templateRust, "utf8");
    expect(syncedRust).toContain('"cargo:cargo-edit" = "0.2.0"');
    expect(syncedRust).toContain("{% if q007_build_cli %}");
    expect(syncedRust).toContain('"github:tj-smith47/anodizer" = "0.31.2"');
    expect(syncedRust).toContain("{% endif %}");
    expect(syncedRust).toContain(
      'rust = { components = ["clippy", "rustfmt"], version = "1.100.1" }'
    );

    const upToDate = Bun.spawnSync(["bun", script, "--check"], { env });
    expect(upToDate.stderr.toString()).toBe("");
    expect(upToDate.exitCode).toBe(0);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("leaves unresolved latest requests while updating other pins and checking", async () => {
  const root = await mkdtemp(join(tmpdir(), "sync-mise-failure-"));
  try {
    await Promise.all(
      ["src/scripts", "template/.config/mise", ".config/mise", "bin"].map(
        (dir) => mkdir(join(root, dir), { recursive: true })
      )
    );
    const script = join(root, "src/scripts/sync-mise-template.ts");
    const template = join(root, "template/.config/mise/config.toml");
    await copySyncScripts(root);
    await writeFile(
      join(root, ".config/mise/config.toml"),
      '[tools]\nbun = "2.0.0"\n'
    );
    const original = '[tools]\nbun = "1.0.0"\nruff = "latest"\n';
    await writeFile(template, original);
    await writeFile(join(root, "bin/mise"), "#!/bin/sh\nexit 1\n", {
      mode: 0o755
    });
    const env = {
      ...process.env,
      PATH: `${join(root, "bin")}:${process.env.PATH}`
    };

    const result = Bun.spawnSync(["bun", script], { env });
    expect(result.exitCode).toBe(0);
    expect(result.stderr.toString()).toContain("ruff");
    expect(await readFile(template, "utf8")).toBe(
      '[tools]\nbun = "2.0.0"\nruff = "latest"\n'
    );

    const checkUnresolved = Bun.spawnSync(["bun", script, "--check"], { env });
    expect(checkUnresolved.exitCode).toBe(0);
    expect(checkUnresolved.stderr.toString()).toContain("ruff");

    const pinnedOriginal = '[tools]\nbun = "1.0.0"\nruff = "1.0.0"\n';
    await writeFile(template, pinnedOriginal);
    const failed = Bun.spawnSync(["bun", script], { env });
    expect(failed.exitCode).not.toBe(0);
    expect(await readFile(template, "utf8")).toBe(pinnedOriginal);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
