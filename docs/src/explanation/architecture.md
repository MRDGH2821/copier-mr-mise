# How the Template Works

`copier-mr-mise` separates the tooling that maintains **this template repository** from the files rendered into **generated projects** under `template/`.

```mermaid
flowchart LR
  Copier["copier.yml<br/>(questions, _exclude, _migrations, _tasks)"]
  Template["template/<br/>(scaffolded files & .jinja)"]
  Project["Generated Project<br/>(.config/mise, .config/hk.pkl, CI)"]
  Root["Repository Root<br/>(.config/mise, .config/hk.pkl, src/hk-hooks)"]

  Copier --> Template
  Template -->|copier copy / update| Project
  Root -.->|kept in sync via diff:template| Template
```

## Layered Tooling

Rather than relying on a single monolithic runner, each tool owns one clear layer:

- **`mise`**: Pins exact versions of every CLI, runtime, and formatter (and runs `postinstall` to install `hk` hooks).
- **`hk`**: Orchestrates fast local checks, formatting, and Git hooks (`pre-commit`, `pre-push`, `commit-msg`) using shared Pkl definitions from `mr-hk-hooks`.
- **`cog` (Cocogitto) + `git-cliff`**: Enforces Conventional Commits, updates manifests during `cog bump`, and regenerates [CHANGELOG.md](https://github.com/MRDGH2821/copier-mr-mise/blob/main/CHANGELOG.md).
- **MegaLinter & CI workflows**: Provide a safety net in CI, with action and workflow SHAs pinned by `refpinner`.

## Root vs. `template/` Parity

Shared configuration files (such as `.editorconfig`, `.ls-lint.yml`, `.typos.toml`, and `.config/hk.pkl`) exist both at the repository root and under `template/`. Keeping both in sync ensures that changes tested in this repository behave the same way in newly scaffolded projects.
