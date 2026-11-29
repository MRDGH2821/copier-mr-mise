#!/usr/bin/env python3
"""Generate src/hk-hooks/MrHkHooks.pkl from all builtins/*.pkl files.

Adapted from jdx/hk's scripts/gen_builtins.py. Skips hk's metadata JSON and
reflection steps: those feed hk's embedded builtin registry, which this
package does not have.
"""

import glob
import json
import os
import subprocess  # nosec B404
import sys

COMMAND_FIELDS = ("check", "check_list_files", "check_diff", "fix")
PKG_DIR = "src/hk-hooks"
OUTPUT = f"{PKG_DIR}/MrHkHooks.pkl"

HK_IMPORT_URL = (
    "package://github.com/jdx/hk/releases/download"
    "/v2.14.0/hk@2.14.0#/Config.pkl"
)

HEADER = """\
// THIS FILE IS GENERATED: Run 'mise run pkl:gen' to generate.

import "__HK_CONFIG_IMPORT__" as Config

/// Indicator for detecting if a step is relevant to a project
class ProjectIndicator {
  /// Exact file path to check for existence
  file: String?

  /// Glob pattern to match any file
  glob: String?

  /// Whether the glob should match files below the project root
  recursive: Boolean?

  /// Content pattern to grep for (requires file to be set)
  contains: String?

  /// Regular expression matched against each line of the file (requires file to be set)
  contains_regex: String?
}

/// Internal class for annotating steps for documentation generation
class meta extends Annotation {
  /// Category for documentation grouping (e.g., "Sorters", "Config", "Text")
  category: String?

  /// Human-readable description of the step
  description: String?

  /// Project indicators for auto-detection
  project_indicators: Listing<ProjectIndicator>?

  /// mise tools that install the executables the step runs, as `mise use` arguments
  mise_tools: List<String>?

  /// Project or documentation URL for tools mise cannot install
  homepage: String?
}

"""


def validate_effect_coverage():
    # Runs the pinned hk package's own pkl CLI via mise shims; arguments are
    # fixed, no untrusted input reaches the command line.
    result = subprocess.run(
        ["pkl", "eval", OUTPUT, "--format", "json"],  # nosec
        capture_output=True,
        text=True,
        check=True,
    )
    steps = json.loads(result.stdout)["all"]
    missing = []
    for name, step in steps.items():
        if not isinstance(step, dict):
            continue
        for field in COMMAND_FIELDS:
            command = step.get(field)
            if command is not None and (
                not isinstance(command, dict)
                or command.get("effect") not in {"read", "write", "destructive"}
            ):
                missing.append(f"{name}.{field}")
    if missing:
        raise RuntimeError(
            "builtin commands missing effects:\n  " + "\n  ".join(sorted(missing))
        )


def main():
    # Each builtin is imported by its own literal `import("...")` expression
    # instead of one `import*` glob: evaluating a glob import evaluates every
    # module it matches, so a config using one builtin would pay for all.
    with open(OUTPUT, "w", newline="\n") as f:
        f.write(HEADER.replace("__HK_CONFIG_IMPORT__", HK_IMPORT_URL))
        for filepath in sorted(glob.glob(f"{PKG_DIR}/builtins/*.pkl")):
            filename = os.path.splitext(os.path.basename(filepath))[0]
            identifier = filename.replace("-", "_")
            f.write(f'{identifier} = import("builtins/{filename}.pkl").{identifier}\n')

        f.write("\n// Inventory used by the effect check in scripts/gen_builtins.py.\n")
        f.write("all = new Mapping<String, Config.Step> {\n")
        for filepath in sorted(glob.glob(f"{PKG_DIR}/builtins/*.pkl")):
            filename = os.path.splitext(os.path.basename(filepath))[0]
            identifier = filename.replace("-", "_")
            f.write(f'  ["{identifier}"] = {identifier}\n')
        f.write("}\n")

    # pkl format exits 11 after formatting; that is expected.
    # Fixed arguments, no untrusted input.
    subprocess.run(["pkl", "format", "--write", OUTPUT])  # nosec
    validate_effect_coverage()


if __name__ == "__main__":
    try:
        main()
    except subprocess.CalledProcessError as e:
        print(e.stderr or e.stdout or str(e), file=sys.stderr)
        sys.exit(1)
