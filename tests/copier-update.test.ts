import { expect, test } from "bun:test";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import { asRecord, envWithoutGit, isRecord } from "./copier-helpers";

const repo = resolve(import.meta.dir, "..");

function run(args: string[], cwd: string) {
  const result = Bun.spawnSync(args, {
    cwd,
    env: envWithoutGit(),
    stdout: "pipe",
    stderr: "pipe"
  });
  if (result.exitCode !== 0) {
    throw new Error(`${args.join(" ")} failed:\n${result.stderr.toString()}`);
  }
  return result.stdout;
}

test("updates Python projects without losing custom mise tasks", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-update-"));
  const source = join(root, "source");

  try {
    await mkdir(source);
    await mkdir(join(root, "empty-hooks"));
    await cp(join(repo, "copier.yml"), join(source, "copier.yml"));
    await cp(join(repo, "template"), join(source, "template"), {
      recursive: true
    });
    const templateConfig = join(
      source,
      "template/.config/mise/conf.d/python.toml"
    );
    const currentConfig = await readFile(templateConfig, "utf8");
    const uvBlock = "[deps.uv]\nauto = true\n\n";
    expect(currentConfig).toContain(uvBlock);
    await writeFile(templateConfig, currentConfig.replace(uvBlock, ""));
    run(["git", "init", "-q"], source);
    run(["git", "config", "core.hooksPath", join(root, "empty-hooks")], source);
    run(["git", "config", "user.name", "Test"], source);
    run(["git", "config", "user.email", "test@example.invalid"], source);
    run(["git", "config", "commit.gpgsign", "false"], source);
    run(["git", "add", "-A"], source);
    run(["git", "commit", "-qm", "baseline"], source);
    run(["git", "-c", "tag.gpgSign=false", "tag", "v0.31.1"], source);
    await writeFile(templateConfig, currentConfig);
    run(["git", "add", "-A"], source);
    run(["git", "commit", "-qm", "current template", "--allow-empty"], source);

    await Promise.all(
      (
        [
          [false, false],
          [false, true],
          [true, false],
          [true, true]
        ] as const
      ).map(async ([python, custom]) => {
        const project = join(root, `python-${python}-custom-${custom}`);
        run(
          [
            "mise",
            "exec",
            "copier@latest",
            "--",
            "copier",
            "copy",
            "--defaults",
            "--skip-tasks",
            "--vcs-ref",
            "v0.31.1",
            "--data",
            "q000_project_name=UpdateCheck",
            "--data",
            "q000_ci=github",
            "--data",
            "q010_use_ai=false",
            "--data",
            `q005_use_python=${python}`,
            source,
            project
          ],
          root
        );
        const config = join(project, ".config/mise/config.toml");
        if (custom) {
          await Bun.write(
            config,
            `${await readFile(config, "utf8")}\n[tasks.custom-check]\nrun = "custom-command"\n`
          );
        }
        run(["git", "init", "-q"], project);
        run(
          ["git", "config", "core.hooksPath", join(root, "empty-hooks")],
          project
        );
        run(["git", "add", "-A"], project);
        run(
          [
            "git",
            "-c",
            "user.name=Test",
            "-c",
            "user.email=test@example.invalid",
            "-c",
            "commit.gpgsign=false",
            "commit",
            "-qm",
            "initial"
          ],
          project
        );
        run(
          [
            "mise",
            "exec",
            "copier@latest",
            "--",
            "copier",
            "update",
            "--defaults",
            "--skip-tasks",
            "--trust",
            "--vcs-ref",
            "HEAD",
            project
          ],
          root
        );
        const updated = asRecord(
          Bun.TOML.parse(await readFile(config, "utf8")),
          "updated mise config"
        );
        const tasks = isRecord(updated.tasks) ? updated.tasks : {};
        const customCheck = isRecord(tasks["custom-check"])
          ? tasks["custom-check"]
          : undefined;
        const pythonConfigPath = join(
          project,
          ".config/mise/conf.d/python.toml"
        );
        const [pythonExists, pyprojectExists] = await Promise.all([
          Bun.file(pythonConfigPath).exists(),
          Bun.file(join(project, "pyproject.toml")).exists()
        ]);
        expect(pythonExists).toBe(python);
        if (python) {
          const updatedPython = asRecord(
            Bun.TOML.parse(await readFile(pythonConfigPath, "utf8")),
            "python.toml"
          );
          const deps = isRecord(updatedPython.deps) ? updatedPython.deps : {};
          const uv = isRecord(deps.uv) ? deps.uv : undefined;
          expect(uv?.auto).toBe(true);
        }
        expect(customCheck?.run === "custom-command").toBe(custom);
        expect(pyprojectExists).toBe(python);
      })
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("keeps an existing Zensical docs project when q002_docs_engine=zensical is supplied on update", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-update-docs-"));
  const source = join(root, "source");

  try {
    await mkdir(source);
    await mkdir(join(root, "empty-hooks"));
    await cp(join(repo, "copier.yml"), join(source, "copier.yml"));
    await cp(join(repo, "template"), join(source, "template"), {
      recursive: true
    });
    run(["git", "init", "-q"], source);
    run(["git", "config", "core.hooksPath", join(root, "empty-hooks")], source);
    run(["git", "config", "user.name", "Test"], source);
    run(["git", "config", "user.email", "test@example.invalid"], source);
    run(["git", "config", "commit.gpgsign", "false"], source);
    run(["git", "add", "-A"], source);
    run(["git", "commit", "-qm", "baseline"], source);
    run(["git", "-c", "tag.gpgSign=false", "tag", "v0.38.0"], source);
    const readme = join(source, "template/README.md.jinja");
    await writeFile(readme, `${await readFile(readme, "utf8")}\n`);
    run(["git", "add", "-A"], source);
    run(["git", "commit", "-qm", "current template"], source);

    const project = join(root, "docs");
    run(
      [
        "mise",
        "exec",
        "copier@latest",
        "--",
        "copier",
        "copy",
        "--defaults",
        "--skip-tasks",
        "--vcs-ref",
        "v0.38.0",
        "--data",
        "q000_project_name=DocsUpdate",
        "--data",
        "q000_ci=github",
        "--data",
        "q001_use_docs=true",
        "--data",
        "q002_docs_engine=zensical",
        source,
        project
      ],
      root
    );
    const answersPath = join(project, ".copier-answers.yml");
    const answers = await readFile(answersPath, "utf8");
    await writeFile(
      answersPath,
      answers.replace(/^q002_docs_engine:.*\n/m, "")
    );
    run(["git", "init", "-q"], project);
    run(
      ["git", "config", "core.hooksPath", join(root, "empty-hooks")],
      project
    );
    run(["git", "add", "-A"], project);
    run(
      [
        "git",
        "-c",
        "user.name=Test",
        "-c",
        "user.email=test@example.invalid",
        "-c",
        "commit.gpgsign=false",
        "commit",
        "-qm",
        "initial"
      ],
      project
    );
    run(
      [
        "mise",
        "exec",
        "copier@latest",
        "--",
        "copier",
        "update",
        "--defaults",
        "--skip-tasks",
        "--trust",
        "--vcs-ref",
        "HEAD",
        "--data",
        "q002_docs_engine=zensical",
        project
      ],
      root
    );
    expect(await Bun.file(join(project, "zensical.toml")).exists()).toBe(true);
    expect(await Bun.file(join(project, "astro.config.mjs")).exists()).toBe(
      false
    );
    expect(await Bun.file(join(project, "docs/src/index.md")).exists()).toBe(
      true
    );
    expect(await readFile(answersPath, "utf8")).toContain(
      "q002_docs_engine: zensical"
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);
