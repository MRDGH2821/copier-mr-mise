import { expect, test } from "bun:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import {
  asRecord,
  isRecord,
  renderCopierProject,
  stageTemplate
} from "./copier-helpers";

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
  return { tools: asRecord(asRecord(Bun.TOML.parse(contents)).tools) };
}

function expectAnodizerCrate(anodizer: string) {
  const parsed = asRecord(Bun.YAML.parse(anodizer), ".anodizer.yaml");
  const defaults = isRecord(parsed.defaults) ? parsed.defaults : undefined;
  const defaultCrates =
    defaults && isRecord(defaults.crates) ? defaults.crates : undefined;
  expect(parsed.crates).toEqual([{ name: expectedSlug, path: "." }]);
  expect(defaultCrates?.tag_template).toBe("v{{ Version }}");
  expect(parsed.partial).toEqual({ by: "os" });
}

type WorkflowJob = {
  if?: string;
  needs?: string | string[];
  permissions?: Record<string, string>;
  "runs-on"?: string;
  strategy?: {
    "fail-fast"?: boolean;
    matrix?: { include?: { os: string; runner: string; targets: string }[] };
  };
  steps?: {
    if?: string;
    name?: string;
    uses?: string;
    with?: Record<string, unknown>;
    env?: Record<string, string>;
  }[];
};

type WorkflowDoc = {
  name?: string;
  on?: {
    push?: { branches?: string[]; tags?: string[] };
    pull_request?: unknown;
  };
  concurrency?: { "cancel-in-progress"?: unknown; group?: string };
  jobs?: Record<string, WorkflowJob>;
};

const expectedOsMatrix = [
  {
    os: "linux",
    runner: "ubuntu-latest",
    targets: "x86_64-unknown-linux-gnu,aarch64-unknown-linux-gnu"
  },
  {
    os: "macos",
    runner: "macos-latest",
    targets: "x86_64-apple-darwin,aarch64-apple-darwin"
  },
  {
    os: "windows",
    runner: "windows-latest",
    targets: "x86_64-pc-windows-msvc,aarch64-pc-windows-msvc"
  }
];

function parseWorkflow(raw: string): WorkflowDoc {
  const parsed = asRecord(Bun.YAML.parse(raw), "workflow");
  const jobs = isRecord(parsed.jobs)
    ? Object.fromEntries(
        Object.entries(parsed.jobs).map(([key, job]) => [
          key,
          isRecord(job) ? job : {}
        ])
      )
    : undefined;
  return {
    concurrency: isRecord(parsed.concurrency) ? parsed.concurrency : undefined,
    jobs,
    name: typeof parsed.name === "string" ? parsed.name : undefined,
    on: isRecord(parsed.on) ? parsed.on : undefined
  };
}

function expectSplitWorkflow(
  raw: string,
  tagRefExpr: string,
  { expectPackslip }: { expectPackslip: boolean }
) {
  const doc = parseWorkflow(raw);
  expect(doc.name).toBe("Rust CLI Release");
  expect(doc.on?.push?.branches).toEqual(["main", "master", "dev"]);
  expect(doc.on?.push?.tags).toEqual(["v*"]);
  expect("pull_request" in (doc.on ?? {})).toBe(true);
  expect(raw.includes("workflow_dispatch")).toBe(false);
  expect(raw.includes("anodizer tag")).toBe(false);

  expect(String(doc.concurrency?.["cancel-in-progress"])).toContain(
    `!startsWith(${tagRefExpr}, 'refs/tags/v')`
  );
  expect(String(doc.concurrency?.group)).toContain(
    `startsWith(${tagRefExpr}, 'refs/tags/v')`
  );

  const build = doc.jobs?.build;
  expect(build?.strategy?.matrix?.include).toEqual(expectedOsMatrix);
  expect(build?.["runs-on"]).toBe("${{ matrix.runner }}");
  const buildSteps = build?.steps ?? [];
  const releaseBuildStep = buildSteps.find(
    (step) =>
      step.with?.args === "release --split --targets ${{ matrix.targets }}"
  );
  const snapshotBuildStep = buildSteps.find(
    (step) =>
      step.with?.args ===
      "release --split --snapshot --targets ${{ matrix.targets }}"
  );
  expect(releaseBuildStep?.if).toBe(
    `\${{ startsWith(${tagRefExpr}, 'refs/tags/v') }}`
  );
  expect(
    Boolean(
      releaseBuildStep?.env?.GITHUB_TOKEN || releaseBuildStep?.env?.GITEA_TOKEN
    )
  ).toBe(true);
  expect(snapshotBuildStep?.if).toBe(
    `\${{ !startsWith(${tagRefExpr}, 'refs/tags/v') }}`
  );
  expect(snapshotBuildStep?.env).toBeUndefined();
  const uploadShard = buildSteps.find((step) =>
    (step.uses ?? "").includes("actions/upload-artifact@")
  );
  expect(uploadShard?.if).toBe(
    `\${{ startsWith(${tagRefExpr}, 'refs/tags/v') }}`
  );
  expect(uploadShard?.with?.name).toBe("anodizer-dist-${{ matrix.os }}");

  const release = doc.jobs?.release;
  expect(release?.if).toBe(`\${{ startsWith(${tagRefExpr}, 'refs/tags/v') }}`);
  expect(release?.needs).toBe("build");
  const releaseSteps = release?.steps ?? [];
  const downloadSteps = releaseSteps.filter((step) =>
    (step.uses ?? "").includes("actions/download-artifact@")
  );
  expect(downloadSteps.length).toBeGreaterThan(0);
  if (expectPackslip) {
    expect(downloadSteps[0]?.with?.pattern).toBe("anodizer-dist-*");
    expect(downloadSteps[0]?.with?.["merge-multiple"]).toBe(true);
    expect(downloadSteps[0]?.with?.path).toBe("dist");
  } else {
    expect(downloadSteps.map((step) => step.with?.name)).toEqual([
      "anodizer-dist-linux",
      "anodizer-dist-macos",
      "anodizer-dist-windows"
    ]);
    for (const step of downloadSteps) {
      expect(step.with?.path).toBe("dist");
    }
  }
  const mergeStep = releaseSteps.find((step) =>
    (step.uses ?? "").includes("anodizer-action@")
  );
  expect(mergeStep?.with?.args).toBe("release --merge");

  if (expectPackslip) {
    const uploadCombined = releaseSteps.find((step) =>
      (step.uses ?? "").includes("actions/upload-artifact@")
    );
    expect(uploadCombined?.with?.name).toBe("anodizer-dist");
    expect(uploadCombined?.with?.path).toBe("dist/");
    expect(build?.permissions).toEqual({ contents: "read" });
    expect(release?.permissions).toEqual({
      actions: "read",
      contents: "write"
    });
    expect(doc.jobs?.packslip?.if).toBe(
      `\${{ startsWith(${tagRefExpr}, 'refs/tags/v') }}`
    );
    expect(doc.jobs?.packslip?.permissions).toEqual({
      attestations: "write",
      contents: "read",
      "id-token": "write"
    });
    expect(doc.jobs?.["publish-packslip"]?.if).toBe(
      `\${{ startsWith(${tagRefExpr}, 'refs/tags/v') }}`
    );
    expect(doc.jobs?.["publish-packslip"]?.permissions).toEqual({
      contents: "write"
    });
  } else {
    expect(raw.includes("packslip")).toBe(false);
  }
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

    const answers = asRecord(
      Bun.YAML.parse(
        await readFile(join(project, ".copier-answers.yml"), "utf8")
      ),
      ".copier-answers.yml"
    );
    expect(answers.q000_project_slug).toBe(expectedSlug);

    const cargo = await readFile(join(project, "Cargo.toml"), "utf8");
    expect(cargo).toContain(`name = "${expectedSlug}"`);

    const presentFlags = await Promise.all(
      cliArtifacts.map((relativePath) =>
        Bun.file(join(project, relativePath)).exists()
      )
    );
    for (const flag of presentFlags) {
      expect(flag).toBe(true);
    }
    const removedFlags = await Promise.all(
      removedCargoDistArtifacts.map((relativePath) =>
        Bun.file(join(project, relativePath)).exists()
      )
    );
    for (const flag of removedFlags) {
      expect(flag).toBe(false);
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
    expectSplitWorkflow(workflow, "github.ref", { expectPackslip: true });
    expect(workflow).toContain("jdx/packslip@");
    expect(workflow).toContain(
      `artifacts: dist/${expectedSlug}-*.tar.gz dist/${expectedSlug}-*.zip`
    );
    expect(workflow).toContain(`bin: ${expectedSlug}`);
    expect(workflow.includes("download:")).toBe(false);
    expect(workflow).toContain("upload: false");
    expect(workflow).toContain("publish-packslip");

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
    const cliFlags = await Promise.all(
      cliArtifacts.map((relativePath) =>
        Bun.file(join(project, relativePath)).exists()
      )
    );
    for (const flag of cliFlags) {
      expect(flag).toBe(false);
    }
    const oldFlags = await Promise.all(
      removedCargoDistArtifacts.map((relativePath) =>
        Bun.file(join(project, relativePath)).exists()
      )
    );
    for (const flag of oldFlags) {
      expect(flag).toBe(false);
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
    expectSplitWorkflow(workflow, "forge.ref", { expectPackslip: false });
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
    expect(workflow).toContain("anodizer release --clean");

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
    expect(rule).toContain("split snapshot build checks");
    expect(rule).toContain("pull requests");
    expect(rule).toContain("`v*` tag");
    expect(rule).toContain("GitLab");

    const config = asRecord(
      Bun.YAML.parse(
        await readFile(join(project, ".config/capa/config.yaml"), "utf8")
      ),
      "capa config"
    );
    const rules = Array.isArray(config.rules)
      ? config.rules.filter(isRecord)
      : [];
    const rustCliRule = rules.find((entry) => entry.id === "rust-cli-release");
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

    const config = asRecord(
      Bun.YAML.parse(
        await readFile(join(project, ".config/capa/config.yaml"), "utf8")
      ),
      "capa config"
    );
    const rules = Array.isArray(config.rules)
      ? config.rules.filter(isRecord)
      : [];
    expect(rules.some((entry) => entry.id === "rust-cli-release")).toBe(false);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);
