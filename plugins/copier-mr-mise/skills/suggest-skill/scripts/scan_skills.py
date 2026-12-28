#!/usr/bin/env python3
"""Read-only frontmatter scanner for locally installed SKILL.md files."""

import os
import pathlib
import re


def main() -> None:
    roots = [
        ".agents/skills",
        ".claude/skills",
        ".codex/skills",
        ".cursor/skills",
        ".gemini/skills",
        ".opencode/skills",
        *sorted(str(p) for p in pathlib.Path("plugins").glob("*/skills")),
        "~/.agents/skills",
        "~/.claude/skills",
        "~/.codex/skills",
        "~/.cursor/skills",
        "~/.gemini/skills",
        "~/.config/opencode/skills",
    ]
    seen: set[str] = set()
    for root in roots:
        base = pathlib.Path(os.path.expanduser(root))
        if not base.is_dir():
            continue
        for md in sorted(base.glob("*/SKILL.md")):
            lines = md.read_text(errors="replace").splitlines()
            if not lines or lines[0].strip() != "---":
                continue
            fm: list[str] = []
            for line in lines[1:]:
                if line.strip() == "---":
                    break
                fm.append(line)
            text = "\n".join(fm)
            name_m = re.search(r"(?m)^name:\s*(.+)$", text)
            name = (name_m.group(1) if name_m else md.parent.name).strip().strip("\"'")
            key = name.casefold()
            if key == "suggest-skill" or key in seen:
                continue
            seen.add(key)
            desc_m = re.search(r"(?ms)^description:\s*(.*?)(?=^[a-zA-Z_-]+:|\Z)", text)
            desc = " ".join((desc_m.group(1) if desc_m else "").split()).strip("\"'")
            desc = re.sub(r"^[>|][-+]?\s*", "", desc)
            manual = bool(re.search(r"(?m)^disable-model-invocation:\s*true\b", text))
            trig_m = re.search(
                r"(?ms)^(?:triggers|tags):\s*(.*?)(?=^[a-zA-Z_-]+:|\Z)", text
            )
            extra = f" | tags: {' '.join(trig_m.group(1).split())}" if trig_m else ""
            mode = "slash-only" if manual else "model+slash"
            print(f"{name} [{mode}] ({root}): {desc}{extra}")


if __name__ == "__main__":
    main()
