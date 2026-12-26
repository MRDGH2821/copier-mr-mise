import { expect, test } from "bun:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { renderCopierProject, stageTemplate } from "./copier-helpers";

function renderCliProject(source: string, project: string, data: string[]) {
  renderCopierProject(source, project, [
    "q000_project_name=My Cool.CLI_App",
    "q000_ci=github",
    "q010_use_ai=false",
    ...data
  ]);
}

async function readRustTools(project: string) {
  const contents = await readFile(
    join(project, ".config/mise/conf.d/rust.toml"),
    "utf8"
  );
  return Bun.TOML.parse(contents) as { tools: Record<string, unknown> };
}

function expectAnodizerCrate(anodizer: string) {
  const parsed = Bun.YAML.parse(anodizer) as {
    crates?: { name: string; path: string }[];
    defaults?: { crates?: { tag_template?: string } };
  };
  expect(parsed.crates).toEqual([{ name: expectedSlug, path: "." }]);
  expect(parsed.defaults?.crates?.tag_template).toBe("v{{ Version }}");
}

const expectedSlug = "my-cool-cli-app";

const cliArtifacts = [
  ".anodizer.yaml",
  ".github/workflows/rust-cli-release.yml",
  ".github/workflows/cargo-tests.yml"
] as const;

const removedCargoDistArtifacts = [
  "dist-workspace.toml",
  ".github/workflows/cargo-dist-release.yml",
  ".github/workflows/packslip.yml"
] as const;

test("CLI on ships slug, lean anodizer, Rust CLI Release; cargo-dist gone", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cli-on-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "cli-on");
    renderCliProject(source, project, [
      "q005_use_rust=true",
      "q007_build_cli=true"
    ]);

    const answers = Bun.YAML.parse(
      await readFile(join(project, ".copier-answers.yml"), "utf8")
    ) as Record<string, unknown>;
    expect(answers.q000_project_slug).toBe(expectedSlug);

    const cargo = await readFile(join(project, "Cargo.toml"), "utf8");
    expect(cargo).toContain(`name = "${expectedSlug}"`);

    for (const relativePath of cliArtifacts) {
      expect(await Bun.file(join(project, relativePath)).exists()).toBe(true);
    }
    for (const relativePath of removedCargoDistArtifacts) {
      expect(await Bun.file(join(project, relativePath)).exists()).toBe(false);
    }

    const anodizer = await readFile(join(project, ".anodizer.yaml"), "utf8");
    expectAnodizerCrate(anodizer);
    expect(anodizer).toContain(`project_name: ${expectedSlug}`);
    expect(anodizer).toContain(
      `${expectedSlug}-{{ Version }}-{{ Os }}-{{ Arch }}`
    );
    expect(anodizer).toMatch(/changelog:\s*\n\s*skip:\s*true/);
    expect(anodizer.includes("homebrew")).toBe(false);
    expect(anodizer.includes("crates.io") || anodizer.includes("cargo:")).toBe(
      false
    );

    const workflow = await readFile(
      join(project, ".github/workflows/rust-cli-release.yml"),
      "utf8"
    );
    expect(workflow).toContain("name: Rust CLI Release");
    expect(workflow).toMatch(/tags:\s*\n\s*-\s*v\*/);
    expect(workflow.includes("workflow_dispatch")).toBe(false);
    expect(workflow.includes("anodizer tag")).toBe(false);
    expect(workflow).toContain("jdx/packslip@");
    expect(workflow).toContain(
      `artifacts: dist/${expectedSlug}-*.tar.gz dist/${expectedSlug}-*.zip`
    );
    expect(workflow).toContain(`bin: ${expectedSlug}`);
    expect(workflow.includes("download:")).toBe(false);
    expect(workflow).toContain("upload: false");
    expect(workflow).toContain("publish-packslip");
    expect(workflow).toMatch(
      /packslip:[\s\S]*permissions:[\s\S]*contents:\s*read/
    );

    const rustTools = await readRustTools(project);
    expect("cargo-dist" in rustTools.tools).toBe(false);
    expect(
      "github:tj-smith47/anodizer" in rustTools.tools ||
        "cargo:anodizer" in rustTools.tools
    ).toBe(true);
    expect(
      await Bun.file(
        join(project, ".config/mise/conf.d/anodizer.toml")
      ).exists()
    ).toBe(false);

    const contributing = await readFile(
      join(project, "CONTRIBUTING.md"),
      "utf8"
    );
    expect(contributing).toContain("## Releasing");
    expect(contributing).toContain("same commit");
    expect(contributing).toContain("release PR");
    expect(contributing.toLowerCase()).toContain("merge commit");
    expect(contributing.toLowerCase()).toContain("retarget");
    expect(contributing).toContain("Rust CLI Release");
    expect(contributing).toContain("v*");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("CLI off omits anodizer release stack even with Rust on", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cli-off-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "cli-off");
    renderCliProject(source, project, [
      "q005_use_rust=true",
      "q007_build_cli=false"
    ]);

    expect(await Bun.file(join(project, "Cargo.toml")).exists()).toBe(true);
    for (const relativePath of cliArtifacts) {
      expect(await Bun.file(join(project, relativePath)).exists()).toBe(false);
    }
    for (const relativePath of removedCargoDistArtifacts) {
      expect(await Bun.file(join(project, relativePath)).exists()).toBe(false);
    }

    const rustTools = await readRustTools(project);
    expect("cargo-dist" in rustTools.tools).toBe(false);
    expect("github:tj-smith47/anodizer" in rustTools.tools).toBe(false);

    const contributing = await readFile(
      join(project, "CONTRIBUTING.md"),
      "utf8"
    );
    expect(contributing.includes("## Releasing")).toBe(false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("Forgejo CLI on ships anodizer-only Rust CLI Release without packslip", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cli-forgejo-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "cli-forgejo");
    renderCliProject(source, project, [
      "q000_ci=forgejo",
      "q005_use_rust=true",
      "q007_build_cli=true"
    ]);

    expect(
      await Bun.file(
        join(project, ".forgejo/workflows/rust-cli-release.yml")
      ).exists()
    ).toBe(true);
    expect(
      await Bun.file(
        join(project, ".github/workflows/rust-cli-release.yml")
      ).exists()
    ).toBe(false);

    const workflow = await readFile(
      join(project, ".forgejo/workflows/rust-cli-release.yml"),
      "utf8"
    );
    expect(workflow).toContain("name: Rust CLI Release");
    expect(workflow).toMatch(/tags:\s*\n\s*-\s*v\*/);
    expect(workflow.includes("workflow_dispatch")).toBe(false);
    expect(workflow.includes("packslip")).toBe(false);
    expect(workflow).toContain("anodizer-action@");

    const anodizer = await readFile(join(project, ".anodizer.yaml"), "utf8");
    expectAnodizerCrate(anodizer);
    expect(anodizer).toMatch(/provider:\s*gitea/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("Forgejo CLI off omits Forgejo Rust CLI Release", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cli-forgejo-off-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "cli-forgejo-off");
    renderCliProject(source, project, [
      "q000_ci=forgejo",
      "q005_use_rust=true",
      "q007_build_cli=false"
    ]);

    expect(
      await Bun.file(
        join(project, ".forgejo/workflows/rust-cli-release.yml")
      ).exists()
    ).toBe(false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("GitLab CLI on ships Rust CLI Release with packslip OIDC", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cli-gitlab-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "cli-gitlab");
    renderCliProject(source, project, [
      "q000_ci=gitlab",
      "q005_use_rust=true",
      "q007_build_cli=true"
    ]);

    expect(
      await Bun.file(
        join(project, ".gitlab/workflows/rust-cli-release.yml")
      ).exists()
    ).toBe(true);
    expect(
      await Bun.file(
        join(project, ".github/workflows/rust-cli-release.yml")
      ).exists()
    ).toBe(false);

    const workflow = await readFile(
      join(project, ".gitlab/workflows/rust-cli-release.yml"),
      "utf8"
    );
    expect(workflow).toMatch(/\$CI_COMMIT_TAG\s*=~\s*\/\^v\//);
    expect(workflow.includes("workflow_dispatch")).toBe(false);
    expect(workflow).toContain("SIGSTORE_ID_TOKEN");
    expect(workflow).toContain("packslip create");
    expect(workflow).toContain(`--bin ${expectedSlug}`);
    expect(workflow).toContain(`dist/${expectedSlug}-*.tar.gz`);
    expect(workflow).toContain("anodizer release");

    const anodizer = await readFile(join(project, ".anodizer.yaml"), "utf8");
    expectAnodizerCrate(anodizer);
    expect(anodizer).toMatch(/provider:\s*gitlab/);
    expect(anodizer).toMatch(/use_job_token:\s*true/);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("GitLab CLI off omits GitLab Rust CLI Release", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cli-gitlab-off-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "cli-gitlab-off");
    renderCliProject(source, project, [
      "q000_ci=gitlab",
      "q005_use_rust=true",
      "q007_build_cli=false"
    ]);

    expect(
      await Bun.file(
        join(project, ".gitlab/workflows/rust-cli-release.yml")
      ).exists()
    ).toBe(false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("CLI on with AI ships capa rust-cli-release rule", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cli-capa-on-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "cli-capa-on");
    renderCliProject(source, project, [
      "q005_use_rust=true",
      "q007_build_cli=true",
      "q010_use_ai=true"
    ]);

    const rulePath = join(project, ".config/capa/rules/rust-cli-release.md");
    expect(await Bun.file(rulePath).exists()).toBe(true);
    const rule = await readFile(rulePath, "utf8");
    expect(rule).toContain("Rust CLI Release");
    expect(rule.toLowerCase()).toContain("anodizer");
    expect(rule.toLowerCase()).toContain("early tag");
    expect(rule.toLowerCase()).toContain("merge commit");

    const config = Bun.YAML.parse(
      await readFile(join(project, ".config/capa/config.yaml"), "utf8")
    ) as { rules: { id: string; path?: string }[] };
    const rustCliRule = config.rules.find(
      (entry) => entry.id === "rust-cli-release"
    );
    expect(rustCliRule?.path).toBe("./rules/rust-cli-release.md");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("CLI off with AI omits capa rust-cli-release rule", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cli-capa-off-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "cli-capa-off");
    renderCliProject(source, project, [
      "q005_use_rust=true",
      "q007_build_cli=false",
      "q010_use_ai=true"
    ]);

    expect(
      await Bun.file(
        join(project, ".config/capa/rules/rust-cli-release.md")
      ).exists()
    ).toBe(false);

    const config = Bun.YAML.parse(
      await readFile(join(project, ".config/capa/config.yaml"), "utf8")
    ) as { rules: { id: string }[] };
    expect(config.rules.some((entry) => entry.id === "rust-cli-release")).toBe(
      false
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);
