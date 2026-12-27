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
  expect(parsed.partial).toEqual({ by: "target" });
}

type WorkflowJob = {
  if?: string;
  needs?: string | string[];
  outputs?: Record<string, string>;
  permissions?: Record<string, string>;
  "runs-on"?: string;
  secrets?: Record<string, string> | string;
  strategy?: {
    "fail-fast"?: boolean;
    matrix?: string;
  };
  steps?: {
    id?: string;
    if?: string;
    name?: string;
    uses?: string;
    with?: Record<string, unknown>;
    env?: Record<string, string>;
  }[];
  uses?: string;
  with?: Record<string, unknown>;
};

type WorkflowDoc = {
  name?: string;
  on?: {
    push?: { branches?: string[]; paths?: string[]; tags?: string[] };
    pull_request?: { branches?: string[]; paths?: string[] };
    workflow_call?: {
      inputs?: Record<
        string,
        { default?: unknown; required?: boolean; type?: string }
      >;
      secrets?: Record<string, { required?: boolean }>;
    };
  };
  concurrency?: { "cancel-in-progress"?: unknown; group?: string };
  jobs?: Record<string, WorkflowJob>;
};

function expectedSnapshotPaths(provider: "github" | "forgejo"): string[] {
  return [
    ".anodizer.yaml",
    ".cargo/**",
    ".config/mise/conf.d/rust.toml",
    `.${provider}/workflows/rust-cli-build.yml`,
    `.${provider}/workflows/rust-cli-snapshot.yml`,
    "Cargo.lock",
    "Cargo.toml",
    "benches/**",
    "build.rs",
    "examples/**",
    "src/**"
  ];
}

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

function expectSplitWorkflows(
  {
    buildRaw,
    releaseRaw,
    snapshotRaw
  }: { buildRaw: string; releaseRaw: string; snapshotRaw: string },
  provider: "github" | "forgejo",
  { expectPackslip }: { expectPackslip: boolean }
) {
  const reusablePath = `./.${provider}/workflows/rust-cli-build.yml`;
  const tokenEnvName = provider === "github" ? "GITHUB_TOKEN" : "GITEA_TOKEN";
  const expectedTokenExpr =
    provider === "github"
      ? "${{ secrets.GITHUB_TOKEN }}"
      : "${{ forge.token }}";

  const releaseDoc = parseWorkflow(releaseRaw);
  expect(releaseDoc.name).toBe("Rust CLI Release");
  expect(releaseDoc.on?.push?.tags).toEqual(["v*"]);
  expect(releaseDoc.on?.push?.branches).toBeUndefined();
  expect(releaseDoc.on?.push?.paths).toBeUndefined();
  expect(releaseDoc.on?.pull_request).toBeUndefined();
  expect(releaseRaw.includes("workflow_dispatch")).toBe(false);
  expect(releaseRaw.includes("anodizer tag")).toBe(false);
  expect(releaseDoc.concurrency?.["cancel-in-progress"]).toBe(false);
  expect(releaseDoc.jobs?.build?.uses).toBe(reusablePath);
  expect(releaseDoc.jobs?.build?.with).toEqual({ snapshot: false });
  expect(releaseDoc.jobs?.build?.secrets).toEqual({
    token: expectedTokenExpr
  });

  const release = releaseDoc.jobs?.release;
  expect(release?.needs).toBe("build");
  const releaseSteps = release?.steps ?? [];
  const downloadSteps = releaseSteps.filter((step) =>
    (step.uses ?? "").includes("actions/download-artifact@")
  );
  expect(downloadSteps).toHaveLength(1);
  expect(downloadSteps[0]?.with?.pattern).toBe("anodizer-dist-*");
  expect(downloadSteps[0]?.with?.["merge-multiple"]).toBe(true);
  expect(downloadSteps[0]?.with?.path).toBe("dist");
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
    expect(releaseDoc.jobs?.build?.permissions).toEqual({ contents: "read" });
    expect(release?.permissions).toEqual({
      actions: "read",
      contents: "write"
    });
    expect(releaseDoc.jobs?.packslip?.permissions).toEqual({
      attestations: "write",
      contents: "read",
      "id-token": "write"
    });
    expect(releaseDoc.jobs?.["publish-packslip"]?.permissions).toEqual({
      contents: "write"
    });
  } else {
    expect(releaseRaw.includes("packslip")).toBe(false);
  }

  const snapshotDoc = parseWorkflow(snapshotRaw);
  expect(snapshotDoc.name).toBe("Rust CLI Snapshot");
  expect(snapshotDoc.on?.pull_request?.branches).toEqual([
    "main",
    "master",
    "dev"
  ]);
  expect(snapshotDoc.on?.pull_request?.paths).toEqual(
    expectedSnapshotPaths(provider)
  );
  expect(snapshotDoc.on?.push?.branches).toEqual(["main", "master", "dev"]);
  expect(snapshotDoc.on?.push?.paths).toEqual(expectedSnapshotPaths(provider));
  expect(snapshotDoc.on?.push?.tags).toBeUndefined();
  expect(snapshotRaw.includes("workflow_dispatch")).toBe(false);
  expect(snapshotRaw.includes("tests/**")).toBe(false);
  expect(snapshotRaw.includes("README.md")).toBe(false);
  expect(snapshotRaw.includes("CHANGELOG.md")).toBe(false);
  expect(snapshotRaw.includes("LICENSE")).toBe(false);
  expect(snapshotDoc.concurrency?.["cancel-in-progress"]).toBe(true);
  expect(snapshotDoc.jobs?.build?.uses).toBe(reusablePath);
  expect(snapshotDoc.jobs?.build?.with).toEqual({ snapshot: true });
  expect(snapshotDoc.jobs?.build?.secrets).toBeUndefined();
  if (expectPackslip) {
    expect(snapshotDoc.jobs?.build?.permissions).toEqual({ contents: "read" });
  }

  const buildDoc = parseWorkflow(buildRaw);
  expect(buildDoc.on?.workflow_call?.inputs?.snapshot).toEqual({
    default: false,
    required: false,
    type: "boolean"
  });
  expect(buildDoc.on?.workflow_call?.secrets?.token).toEqual({
    required: false
  });
  const plan = buildDoc.jobs?.plan;
  expect(plan?.["runs-on"]).toBe("ubuntu-latest");
  expect(plan?.outputs?.matrix).toBe(
    "${{ steps.anodizer.outputs.split-matrix }}"
  );
  if (provider === "github") {
    expect(plan?.permissions).toEqual({ contents: "read" });
  }
  const planSteps = plan?.steps ?? [];
  expect(
    planSteps.some((step) => (step.uses ?? "").includes("actions/checkout@"))
  ).toBe(true);
  const planAnodizerStep = planSteps.find((step) =>
    (step.uses ?? "").includes("anodizer-action@")
  );
  expect(planAnodizerStep?.id).toBe("anodizer");
  expect(planAnodizerStep?.with?.["install-only"]).toBe(true);

  const build = buildDoc.jobs?.build;
  expect(build?.name).toBe("Build (${{ matrix.target }})");
  expect(build?.needs).toBe("plan");
  expect(build?.strategy?.["fail-fast"]).toBe(false);
  expect(build?.strategy?.matrix).toBe(
    "${{ fromJson(needs.plan.outputs.matrix) }}"
  );
  expect(build?.["runs-on"]).toBe("${{ matrix.os }}");
  const buildSteps = build?.steps ?? [];
  const releaseBuildStep = buildSteps.find(
    (step) =>
      step.with?.args === "release --split --targets ${{ matrix.target }}"
  );
  const snapshotBuildStep = buildSteps.find(
    (step) =>
      step.with?.args ===
      "release --split --snapshot --targets ${{ matrix.target }}"
  );
  expect(releaseBuildStep?.if).toBe("${{ !inputs.snapshot }}");
  expect(releaseBuildStep?.env?.[tokenEnvName]).toBe("${{ secrets.token }}");
  expect(snapshotBuildStep?.if).toBe("${{ inputs.snapshot }}");
  expect(snapshotBuildStep?.env).toBeUndefined();
  const uploadShard = buildSteps.find((step) =>
    (step.uses ?? "").includes("actions/upload-artifact@")
  );
  expect(uploadShard?.if).toBe("${{ !inputs.snapshot }}");
  expect(uploadShard?.with?.name).toBe("anodizer-dist-${{ matrix.target }}");
  if (expectPackslip) {
    expect(build?.permissions).toEqual({ contents: "read" });
  }
}

const expectedSlug = "my-cool-cli-app";

const cliArtifacts = [
  ".anodizer.yaml",
  ".github/workflows/rust-cli-build.yml",
  ".github/workflows/rust-cli-release.yml",
  ".github/workflows/rust-cli-snapshot.yml",
  ".github/workflows/cargo-tests.yml"
] as const;

const forgejoCliArtifacts = [
  ".anodizer.yaml",
  ".forgejo/workflows/rust-cli-build.yml",
  ".forgejo/workflows/rust-cli-release.yml",
  ".forgejo/workflows/rust-cli-snapshot.yml"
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

    const [buildRaw, releaseRaw, snapshotRaw] = await Promise.all([
      readFile(join(project, ".github/workflows/rust-cli-build.yml"), "utf8"),
      readFile(join(project, ".github/workflows/rust-cli-release.yml"), "utf8"),
      readFile(join(project, ".github/workflows/rust-cli-snapshot.yml"), "utf8")
    ]);
    expectSplitWorkflows({ buildRaw, releaseRaw, snapshotRaw }, "github", {
      expectPackslip: true
    });
    expect(releaseRaw).toContain("jdx/packslip@");
    expect(releaseRaw).toContain(
      `artifacts: dist/${expectedSlug}-*.tar.gz dist/${expectedSlug}-*.zip`
    );
    expect(releaseRaw).toContain(`bin: ${expectedSlug}`);
    expect(releaseRaw.includes("download:")).toBe(false);
    expect(releaseRaw).toContain("upload: false");
    expect(releaseRaw).toContain("publish-packslip");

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

    const presentFlags = await Promise.all(
      forgejoCliArtifacts.map((relativePath) =>
        Bun.file(join(project, relativePath)).exists()
      )
    );
    for (const flag of presentFlags) {
      expect(flag).toBe(true);
    }
    expect(
      await Bun.file(
        join(project, ".github/workflows/rust-cli-release.yml")
      ).exists()
    ).toBe(false);

    const [buildRaw, releaseRaw, snapshotRaw] = await Promise.all([
      readFile(join(project, ".forgejo/workflows/rust-cli-build.yml"), "utf8"),
      readFile(
        join(project, ".forgejo/workflows/rust-cli-release.yml"),
        "utf8"
      ),
      readFile(
        join(project, ".forgejo/workflows/rust-cli-snapshot.yml"),
        "utf8"
      )
    ]);
    expectSplitWorkflows({ buildRaw, releaseRaw, snapshotRaw }, "forgejo", {
      expectPackslip: false
    });
    expect(buildRaw).toContain("anodizer-action@");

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

    const absentFlags = await Promise.all(
      forgejoCliArtifacts.map((relativePath) =>
        Bun.file(join(project, relativePath)).exists()
      )
    );
    for (const flag of absentFlags) {
      expect(flag).toBe(false);
    }
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("Rust off omits CLI workflows even when q007_build_cli is true", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-cli-rust-off-"));
  try {
    const source = await stageTemplate(root);
    await Promise.all(
      [
        { artifacts: cliArtifacts, ci: "github" },
        { artifacts: forgejoCliArtifacts, ci: "forgejo" }
      ].map(async ({ artifacts, ci }) => {
        const project = join(root, `rust-off-${ci}`);
        renderCliProject(source, project, [
          `q000_ci=${ci}`,
          "q005_use_rust=false",
          "q007_build_cli=true"
        ]);
        const absentFlags = await Promise.all(
          artifacts.map((relativePath) =>
            Bun.file(join(project, relativePath)).exists()
          )
        );
        for (const flag of absentFlags) {
          expect(flag).toBe(false);
        }
      })
    );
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
    expect(rule).toContain("Rust CLI Snapshot");
    expect(rule.toLowerCase()).toContain("anodizer");
    expect(rule.toLowerCase()).toContain("early tag");
    expect(rule.toLowerCase()).toContain("merge commit");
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
