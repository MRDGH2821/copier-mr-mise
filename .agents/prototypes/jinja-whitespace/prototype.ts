import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

type VariantKey = "inline" | "own_lines" | "explicit";

type Variant = {
  key: VariantKey;
  label: string;
  template: string;
};

type VariantMeta = {
  key: VariantKey;
  label: string;
  snippet: string;
};

type Combo = {
  ci: string;
  docs: boolean;
  buildCli: boolean;
  taste: boolean;
};

type Analysis = {
  text: string;
  lines: number;
  blankLines: number;
  doubleBlankLines: number;
};

type Result = Combo & {
  id: string;
  outputs: Record<VariantKey, Analysis>;
  matchesInline: Record<VariantKey, boolean>;
};

const here = import.meta.dir;
const repo = resolve(here, "../../..");
const copierConfigPath = join(repo, "copier.yml");
const currentTemplatePath = join(here, "baseline-inline.config.yaml.jinja");
const candidateTemplatePath = join(here, "candidate.config.yaml.jinja");
const reportTemplatePath = join(here, "report-template.html");
const outputPath = Bun.argv[2] ?? join(here, "index.html");

const ciOptions = ["github", "gitlab", "forgejo"];
const boolOptions = [false, true];

function splitLines(text: string): string[] {
  return (text.endsWith("\n") ? text.slice(0, -1) : text).split("\n");
}

function analyze(text: string): Analysis {
  const lines = splitLines(text);
  let blankLines = 0;
  let doubleBlankLines = 0;
  let run = 0;
  for (const line of lines) {
    if (line.trim() === "") {
      blankLines += 1;
      run += 1;
      if (run === 2) doubleBlankLines += 1;
    } else {
      run = 0;
    }
  }
  return { text, lines: lines.length, blankLines, doubleBlankLines };
}

function comboId(combo: Combo): string {
  return [
    combo.ci,
    combo.docs ? "docs-on" : "docs-off",
    combo.buildCli ? "cli-on" : "cli-off",
    combo.taste ? "taste-on" : "taste-off"
  ].join("-");
}

function snippetFor(template: string): string {
  const lines = template.split("\n");
  const index = lines.findIndex(function (line) {
    return line.includes("{% if q007_build_cli");
  });
  if (index === -1) throw new Error("q007_build_cli block not found");
  const start = Math.max(0, index - 2);
  const end = Math.min(lines.length, index + 8);
  return lines
    .slice(start, end)
    .map(function (line, offset) {
      return String(start + offset + 1).padStart(3, " ") + " | " + line;
    })
    .join("\n");
}

function variantOptionsHtml(meta: VariantMeta[]): string {
  return meta
    .map(function (variant) {
      const checked = variant.key === "own_lines" ? " checked" : "";
      return (
        '<label class="variant-option"><input type="radio" name="variant" value="' +
        variant.key +
        '"' +
        checked +
        "> " +
        variant.label +
        "</label>"
      );
    })
    .join("\n");
}

async function main(): Promise<void> {
  const currentTemplate = await readFile(currentTemplatePath, "utf8");
  const candidateTemplate = await readFile(candidateTemplatePath, "utf8");
  const explicitTemplate = candidateTemplate.replace(
    /(\{%\s*(?:if|elif|else|endif)\b[^%]*?)\s*%\}/g,
    "$1 -%}"
  );
  if (!explicitTemplate.includes("-%}")) {
    throw new Error("explicit whitespace-control variant was not generated");
  }

  const variants: Variant[] = [
    { key: "inline", label: "Current inline tags", template: currentTemplate },
    {
      key: "own_lines",
      label: "Tags on own lines (trim_blocks)",
      template: candidateTemplate
    },
    {
      key: "explicit",
      label: "Own lines with explicit -%} markers",
      template: explicitTemplate
    }
  ];
  const variantMeta: VariantMeta[] = variants.map(function (variant) {
    return {
      key: variant.key,
      label: variant.label,
      snippet: snippetFor(variant.template)
    };
  });

  const scratch = await mkdtemp(join(tmpdir(), "jinja-whitespace-"));
  try {
    const source = join(scratch, "source");
    await mkdir(join(source, "template/.config/capa"), { recursive: true });
    await cp(copierConfigPath, join(source, "copier.yml"));
    for (const variant of variants) {
      await writeFile(
        join(source, "template/.config/capa/" + variant.key + ".yaml.jinja"),
        variant.template
      );
    }

    const combos: Combo[] = [];
    for (const ci of ciOptions) {
      for (const docs of boolOptions) {
        for (const buildCli of boolOptions) {
          for (const taste of boolOptions) {
            combos.push({ ci, docs, buildCli, taste });
          }
        }
      }
    }

    const results: Result[] = [];
    for (const [index, combo] of combos.entries()) {
      const dest = join(scratch, "out", comboId(combo));
      const args = [
        "copy",
        "--defaults",
        "--skip-tasks",
        "--data",
        "q000_project_name=TemplateCheck",
        "--data",
        "q000_ci=" + combo.ci,
        "--data",
        "q001_use_docs=" + combo.docs,
        "--data",
        "q005_use_rust=true",
        "--data",
        "q007_build_cli=" + combo.buildCli,
        "--data",
        "q010_use_ai=true",
        "--data",
        "q010_use_taste_skill=" + combo.taste,
        source,
        dest
      ];
      const proc = Bun.spawnSync(["copier", ...args], {
        stdout: "pipe",
        stderr: "pipe"
      });
      if (proc.exitCode !== 0) {
        throw new Error(
          "copier failed for " + comboId(combo) + ":\n" + proc.stderr.toString()
        );
      }

      const outputs = {} as Record<VariantKey, Analysis>;
      for (const variant of variants) {
        const text = await readFile(
          join(dest, ".config/capa/" + variant.key + ".yaml"),
          "utf8"
        );
        outputs[variant.key] = analyze(text);
      }

      const matchesInline = {} as Record<VariantKey, boolean>;
      for (const variant of variants) {
        matchesInline[variant.key] =
          outputs[variant.key].text === outputs.inline.text;
      }
      results.push({
        ...combo,
        id: comboId(combo),
        outputs,
        matchesInline
      });
      if ((index + 1) % 8 === 0) {
        console.log("rendered " + (index + 1) + "/" + combos.length);
      }
    }

    const allOwnLinesMatch = results.every(function (result) {
      return result.matchesInline.own_lines;
    });
    const allExplicitMatch = results.every(function (result) {
      return result.matchesInline.explicit;
    });
    let explicitMismatchCount = 0;
    for (const result of results) {
      if (!result.matchesInline.explicit) explicitMismatchCount += 1;
    }
    let maxBlankLines = 0;
    let maxConsecutiveBlankLines = 0;
    for (const result of results) {
      for (const key of ["inline", "own_lines", "explicit"] as VariantKey[]) {
        maxBlankLines = Math.max(maxBlankLines, result.outputs[key].blankLines);
        maxConsecutiveBlankLines = Math.max(
          maxConsecutiveBlankLines,
          result.outputs[key].doubleBlankLines
        );
      }
    }

    const reportTemplate = await readFile(reportTemplatePath, "utf8");
    const embedded = JSON.stringify({
      variants: variantMeta,
      results,
      allOwnLinesMatch,
      allExplicitMatch
    }).replace(/</g, "\\u003c");
    const html = reportTemplate
      .replace("<!--__VARIANT_OPTIONS__-->", function () {
        return variantOptionsHtml(variantMeta);
      })
      .replace(/\/\*__DATA__\*\/\s*null/, function () {
        return embedded;
      });
    await writeFile(outputPath, html);

    console.log(
      "Rendered " +
        results.length +
        " option combinations across " +
        variants.length +
        " template variants."
    );
    console.log(
      "Own-line tags identical to current inline in all combinations: " +
        (allOwnLinesMatch ? "yes" : "NO")
    );
    console.log(
      "Explicit -%} markers identical in all combinations: " +
        (allExplicitMatch
          ? "yes"
          : "no (" + explicitMismatchCount + "/" + results.length + " differ)")
    );
    console.log("Max blank lines in any output: " + maxBlankLines);
    console.log(
      "Max consecutive blank lines in any output: " + maxConsecutiveBlankLines
    );
    console.log("HTML report: " + outputPath);
    if (!allOwnLinesMatch) process.exit(1);
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}

await main();
