# Changelog

All notable changes to this project will be documented in this file. See [conventional commits](https://www.conventionalcommits.org/) for commit guidelines.

---

## [0.44.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.43.0..v0.44.0) - 2026-12-31

### Bug Fixes

- **(hk)** strengthen documentation drift checks - ([d8f40be](https://github.com/MRDGH2821/copier-mr-mise/commit/d8f40be8bb321f456fa752e920cfff67e590250d)) - MRDGH2821
- **(hk)** fail docs drift checks when inventory sources are missing - ([f019e2e](https://github.com/MRDGH2821/copier-mr-mise/commit/f019e2e4d26a93810339efd8e77519cdb1c70a64)) - MRDGH2821
- **(hk)** generate Astro types before bun-check - ([de313d3](https://github.com/MRDGH2821/copier-mr-mise/commit/de313d33e3b1bb879790678efc10eb9f6d6f6312)) - MRDGH2821
- **(megalinter)** share mise config file listing - ([fe16f59](https://github.com/MRDGH2821/copier-mr-mise/commit/fe16f5974c435b515a96e910d0354b8d79984f82)) - MRDGH2821
- **(megalinter)** resolve Starlight Docs links in lychee - ([9534fea](https://github.com/MRDGH2821/copier-mr-mise/commit/9534feab2f9ea3f6f90ef715e445baa3daa493f7)) - MRDGH2821
- restore bullet lists inside configure-ci MDX tabs - ([e9e777b](https://github.com/MRDGH2821/copier-mr-mise/commit/e9e777bb1f6e3b24b870f3bb6611429d8292122b)) - MRDGH2821

### Documentation

- migrate docs site content from zensical to starlight - ([e4785af](https://github.com/MRDGH2821/copier-mr-mise/commit/e4785af0fd42744e65c36a60e1f5c12c17024749)) - MRDGH2821
- add Starlight splash home page - ([988b89b](https://github.com/MRDGH2821/copier-mr-mise/commit/988b89b8cfb6937dddbabbe068690bee4ff3a0e9)) - MRDGH2821
- sync docs with current template config and tasks - ([30035ad](https://github.com/MRDGH2821/copier-mr-mise/commit/30035ad388e546a4241c8a23c98f2853e9d6e92b)) - MRDGH2821
- align refpinner description with glossary - ([7afd056](https://github.com/MRDGH2821/copier-mr-mise/commit/7afd056049b8fc26c0926cf9e233bab3f23de797)) - MRDGH2821
- add ADR 0008 and mark ADR 0001 as template-only - ([d8b56eb](https://github.com/MRDGH2821/copier-mr-mise/commit/d8b56eb35ee584ec7bbee6b661cfec16cdb7d6fc)) - MRDGH2821
- add Zensical to Starlight migration guide - ([f4ba792](https://github.com/MRDGH2821/copier-mr-mise/commit/f4ba792fcd28306a84a9cfdad8cd69d01fb7f011)) - MRDGH2821
- sync reference docs and agent instructions with current config - ([19b7e29](https://github.com/MRDGH2821/copier-mr-mise/commit/19b7e29ee0023de2c4ebb2cb0310028193275f98)) - MRDGH2821

### Features

- add new skills for stacks - ([3c36ed7](https://github.com/MRDGH2821/copier-mr-mise/commit/3c36ed7a40a36ce6040b9ff8ea616a54cd9d436c)) - MRDGH2821
- add check:docs drift verification script and tests - ([2971527](https://github.com/MRDGH2821/copier-mr-mise/commit/2971527e55b8af25cd3e9c1663d07a51eed515f1)) - MRDGH2821

### Miscellaneous Chores

- **(copier)** ignore mdx files in template bunfig - ([5c89217](https://github.com/MRDGH2821/copier-mr-mise/commit/5c89217f41a6c966f65ffa3483d5357bbc5af925)) - MRDGH2821
- **(hk)** update check-placeholders exclusions for starlight docs - ([e3de5b6](https://github.com/MRDGH2821/copier-mr-mise/commit/e3de5b6e495a6130ae87c8bc9f55bc95599f9610)) - MRDGH2821
- **(hk)** run check-docs in template_checks - ([b9aa5e6](https://github.com/MRDGH2821/copier-mr-mise/commit/b9aa5e662b5d6df2dd4892b9df57f26de3f2412c)) - MRDGH2821
- **(hk)** exclude migration guide from check-placeholders - ([781986a](https://github.com/MRDGH2821/copier-mr-mise/commit/781986a7d354228545f65324289b7ad2e2fa291c)) - MRDGH2821
- merge pull request #172 from MRDGH2821/chore/release-v0.43.0 - ([264eff0](https://github.com/MRDGH2821/copier-mr-mise/commit/264eff02c63c5bcc64b3a986f9abd2eaa0e93b5c)) - Mihir Rabade
- format files & update lockfiles - ([ce5a022](https://github.com/MRDGH2821/copier-mr-mise/commit/ce5a02244f0cb416226f8039d40f049fb8d00a5a)) - MRDGH2821
- add TWPM sister skills to capa config - ([ac1e5a9](https://github.com/MRDGH2821/copier-mr-mise/commit/ac1e5a9da2980f47304115f1d4ce8a97582c6d87)) - MRDGH2821
- merge pull request #173 from MRDGH2821/MRDGH2821/feat/stack-skills-and-starlight-docs - ([d045842](https://github.com/MRDGH2821/copier-mr-mise/commit/d045842f258d982812b1f77c18beffaf1de92fe7)) - Mihir Rabade
- merge pull request #174 from MRDGH2821/MRDGH2821/fix/docs-drift-checks - ([98543f4](https://github.com/MRDGH2821/copier-mr-mise/commit/98543f4ed91a18b8b60ff85f6a3b8d1afbedd8b8)) - Mihir Rabade

### Style

- match format with root - ([4d7d1ef](https://github.com/MRDGH2821/copier-mr-mise/commit/4d7d1efcaa3f3a60077bd3737a0bb527d46b5673)) - MRDGH2821

### Tests

- add starlight docs validation tests - ([bea5c51](https://github.com/MRDGH2821/copier-mr-mise/commit/bea5c51025b865d8e3eaad0c7353b358412e413b)) - MRDGH2821

### Build

- **(mise)** replace zensical with starlight deps and config - ([5ad8e9b](https://github.com/MRDGH2821/copier-mr-mise/commit/5ad8e9b3f914d57f0a27281722b19ed4646f296f)) - MRDGH2821
- **(mise)** update pins - ([23c9c8f](https://github.com/MRDGH2821/copier-mr-mise/commit/23c9c8f9bada717834ab4d91ba2216df3d8923a2)) - MRDGH2821

### Ci

- **(github)** switch docs workflow from zensical to starlight - ([1e78ff4](https://github.com/MRDGH2821/copier-mr-mise/commit/1e78ff4c6633b209ca75c1f4bb73efba54b864fd)) - MRDGH2821

---

## [0.43.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.42.1..v0.43.0) - 2026-12-30

### Documentation

- **(copier)** update plugin docs for which-skill - ([9efeb08](https://github.com/MRDGH2821/copier-mr-mise/commit/9efeb0850f87f75219301d4f317e0e6918eff639)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #170 from MRDGH2821/chore/release-v0.42.1 - ([9a7700b](https://github.com/MRDGH2821/copier-mr-mise/commit/9a7700baf4d20191ab3ca0e379ae05d43318b43a)) - Mihir Rabade
- merge pull request #171 from MRDGH2821/MRDGH2821/refactor/which-skill - ([d15e12c](https://github.com/MRDGH2821/copier-mr-mise/commit/d15e12cffd0890191ee886c7864d4d3aea34e11c)) - Mihir Rabade

### Refactoring

- **(copier)** rename suggest-skill to which-skill - ([167287e](https://github.com/MRDGH2821/copier-mr-mise/commit/167287eac8ed888df989772cdb72b1c4f7d7a03e)) - MRDGH2821

---

## [0.42.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.42.0..v0.42.1) - 2026-12-30

### Bug Fixes

- **(copier)** pass TARGET to split shard builds - ([85dc5f3](https://github.com/MRDGH2821/copier-mr-mise/commit/85dc5f31bb54617ec0875ce15273edd5f1bae554)) - MRDGH2821

### Miscellaneous Chores

- **(cocogitto)** add commit scope - ([1da3273](https://github.com/MRDGH2821/copier-mr-mise/commit/1da3273fa30ae03fedff063ccb6dfea1599df784)) - MRDGH2821
- merge pull request #167 from MRDGH2821/chore/release-v0.42.0 - ([5cd624e](https://github.com/MRDGH2821/copier-mr-mise/commit/5cd624e1e4fcf654fc8721fb589b63164213d664)) - Mihir Rabade
- merge pull request #169 from MRDGH2821/MRDGH2821/fix/rust-cli-split-target-env - ([14247a7](https://github.com/MRDGH2821/copier-mr-mise/commit/14247a728ace1944d20fa114fb7212ba92dcfeb4)) - Mihir Rabade

### Build

- **(mise)** update pins - ([726f863](https://github.com/MRDGH2821/copier-mr-mise/commit/726f863016cee4a7941fe3ca95f01d50eed88ac2)) - MRDGH2821

---

## [0.42.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.41.0..v0.42.0) - 2026-12-29

### Documentation

- **(copier)** document suggest-skill plugin skill - ([f31d7ff](https://github.com/MRDGH2821/copier-mr-mise/commit/f31d7ff1c7f3382de2bd1be3b17c02f6f85bc54b)) - MRDGH2821
- **(copier)** add DeepSeek to AI attribution provider table - ([7614212](https://github.com/MRDGH2821/copier-mr-mise/commit/7614212b65bcb64debd8fd4364548b5eff3bd2b6)) - MRDGH2821
- add skill-router research notes and cspell entry - ([f59f359](https://github.com/MRDGH2821/copier-mr-mise/commit/f59f359138ff4bbedbecb0b4b659b5c9d74c78af)) - MRDGH2821
- record agent work log for #161 - ([39d580c](https://github.com/MRDGH2821/copier-mr-mise/commit/39d580c13df3851288497ef9d45bdd6336b871a8)) - MRDGH2821
- record agent work log for #160 - ([59e63f7](https://github.com/MRDGH2821/copier-mr-mise/commit/59e63f70af9d3d4c6293762f4b093a99ab1f5f7d)) - MRDGH2821

### Features

- **(copier)** add suggest-skill plugin skill - ([1b21a28](https://github.com/MRDGH2821/copier-mr-mise/commit/1b21a28470ad5e5333a870791b407fcc78355193)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #159 from MRDGH2821/chore/release-v0.41.0 - ([b9b15ef](https://github.com/MRDGH2821/copier-mr-mise/commit/b9b15ef5c13f8409c8da6b37a270d3bd630e5942)) - Mihir Rabade
- merge pull request #163 from MRDGH2821/MRDGH2821/feat/suggest-skill - ([bc24886](https://github.com/MRDGH2821/copier-mr-mise/commit/bc24886e5a81f83d78dbfc05c492f33af8dd71d2)) - Mihir Rabade
- merge pull request #164 from MRDGH2821/MRDGH2821/refactor/single-docs-skill - ([4e8ed22](https://github.com/MRDGH2821/copier-mr-mise/commit/4e8ed228edd029fd48df9fcfc3cd73050f1b7cac)) - Mihir Rabade
- merge pull request #165 from MRDGH2821/MRDGH2821/feat/ai-attribution-deepseek - ([d3dff9d](https://github.com/MRDGH2821/copier-mr-mise/commit/d3dff9d58a93a874a78cb6d5137d44520670bff4)) - Mihir Rabade
- merge pull request #166 from MRDGH2821/MRDGH2821/fix/jscpd-test-clones - ([7c4f351](https://github.com/MRDGH2821/copier-mr-mise/commit/7c4f3515be5372a3783ed4daf1f8e61d30bd23d0)) - Mihir Rabade

### Refactoring

- **(copier)** tighten suggest-skill and extract frontmatter scanner - ([b4c4d66](https://github.com/MRDGH2821/copier-mr-mise/commit/b4c4d6619c085eba95270a1590ae289381ecb206)) - MRDGH2821
- **(copier)** keep only technical-writing-pro-max docs skill - ([a1369b0](https://github.com/MRDGH2821/copier-mr-mise/commit/a1369b091b8d438803c7cb7433b8fa28a71a0c86)) - MRDGH2821

### Tests

- **(jscpd)** deduplicate copier test helpers - ([f5d6ac0](https://github.com/MRDGH2821/copier-mr-mise/commit/f5d6ac04ebc34dd76c4823e860d9b9d2fc037de5)) - MRDGH2821

### Build

- **(mise)** add bump script - ([b967121](https://github.com/MRDGH2821/copier-mr-mise/commit/b967121877ac24afa985a26480135181b6268996)) - MRDGH2821
- **(mise)** update pins - ([c92c844](https://github.com/MRDGH2821/copier-mr-mise/commit/c92c8443abe1a97e301092ed421a77b037d0f01f)) - MRDGH2821

---

## [0.41.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.40.0..v0.41.0) - 2026-12-27

### Documentation

- **(copier)** document split Rust CLI workflows and docs path filters - ([01f2ded](https://github.com/MRDGH2821/copier-mr-mise/commit/01f2ded778ca2c65a522fd13f265d3c2a77dab2d)) - MRDGH2821
- **(copier)** record ADR 0007 and dynamic target matrix docs - ([04d2a45](https://github.com/MRDGH2821/copier-mr-mise/commit/04d2a452f5f49ffcdb754914ae7aacdbd829119b)) - MRDGH2821

### Features

- **(copier)** split Rust CLI release and snapshot workflows - ([8366e58](https://github.com/MRDGH2821/copier-mr-mise/commit/8366e58ebb4ad2febd6580ddd026fef4bf6544c0)) - MRDGH2821
- **(copier)** drive Rust CLI build matrix dynamically by target - ([23cd160](https://github.com/MRDGH2821/copier-mr-mise/commit/23cd160ca83016301a1835043768203dd44f235b)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #152 from MRDGH2821/chore/release-v0.40.0 - ([934f90d](https://github.com/MRDGH2821/copier-mr-mise/commit/934f90da8acd1a05a1c113ef084df40e28762b43)) - Mihir Rabade

### Ci

- **(copier)** restrict cargo-tests workflow by branch and Rust paths - ([5e294da](https://github.com/MRDGH2821/copier-mr-mise/commit/5e294da6fa04a6be555ed1cf3ce97c9a3177b7d4)) - MRDGH2821
- **(copier)** drop .config and mise lockfile triggers from docs workflows - ([ec242d8](https://github.com/MRDGH2821/copier-mr-mise/commit/ec242d865850d13eb4af0ad104bdb11389b30e4a)) - MRDGH2821

---

## [0.40.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.39.0..v0.40.0) - 2026-12-27

### Bug Fixes

- **(copier)** use JSON array for glab api topics in update-repo-metadata - ([963b9e7](https://github.com/MRDGH2821/copier-mr-mise/commit/963b9e72ffe64b21cd55a37371c3f0640ca74d75)) - MRDGH2821

### Documentation

- **(copier)** document update-repo-metadata plugin skill - ([a0a3c80](https://github.com/MRDGH2821/copier-mr-mise/commit/a0a3c801e96f01e54c1cad6f970052482b5186a6)) - MRDGH2821
- **(copier)** clarify update-repo-metadata CLI usage and fallback - ([1fc662d](https://github.com/MRDGH2821/copier-mr-mise/commit/1fc662df7797fb260fafdaffe3ca63d4734e4f19)) - MRDGH2821
- move changelog heading above v0.39.0 section - ([b7920a1](https://github.com/MRDGH2821/copier-mr-mise/commit/b7920a142c15f8a5b54f512b1f9f559a537896c2)) - MRDGH2821
- align ryl quote behavior and cspell.yaml exclusions - ([8f65ec6](https://github.com/MRDGH2821/copier-mr-mise/commit/8f65ec6b3cb93e246c6333f43a189b8720d39a95)) - MRDGH2821

### Features

- **(copier)** add update-repo-metadata plugin skill - ([a9a4a4d](https://github.com/MRDGH2821/copier-mr-mise/commit/a9a4a4d56a952fe7c6ab78fbaeffc161c59b296a)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** add keepachangelog to dictionary - ([b357b31](https://github.com/MRDGH2821/copier-mr-mise/commit/b357b315905d0aa4a728a656993c7af7cc5b1a67)) - MRDGH2821
- **(cspell)** update list - ([901e690](https://github.com/MRDGH2821/copier-mr-mise/commit/901e69061c66628b0e8353d072dea17f18cbd691)) - MRDGH2821
- **(cspell)** add keepachangelog and twpm to dictionary - ([deb7c84](https://github.com/MRDGH2821/copier-mr-mise/commit/deb7c84dd53822668d529a925688c461f3c9ba35)) - MRDGH2821
- **(hk)** exclude .config/cspell.yaml in typos and check_placeholders - ([017301b](https://github.com/MRDGH2821/copier-mr-mise/commit/017301b44ffd9dbbee2f94c2dc66f9d05ded8982)) - MRDGH2821
- drop pedantic and style categories from bun lint - ([f18c592](https://github.com/MRDGH2821/copier-mr-mise/commit/f18c592ec6f5370ea97a271d7721e448b66691e4)) - MRDGH2821
- use Keep a Changelog format in releasaurus - ([9d39720](https://github.com/MRDGH2821/copier-mr-mise/commit/9d3972059e946a955d1b7037e517b7c8d5c765b7)) - MRDGH2821
- remove releasaurus configuration - ([942a3f5](https://github.com/MRDGH2821/copier-mr-mise/commit/942a3f5d9f803c8bf56fdb09e4b49c94e72057d1)) - MRDGH2821
- drop redundant YAML quotes in ryl config - ([cdd5b1a](https://github.com/MRDGH2821/copier-mr-mise/commit/cdd5b1a0a18c412a688e810eb53beacad8768317)) - MRDGH2821
- merge pull request #150 from MRDGH2821/MRDGH2821/feat/lint-cleanup-and-repo-metadata-skill - ([8b66c81](https://github.com/MRDGH2821/copier-mr-mise/commit/8b66c814776d49ff15c78ccb6ffc5bb5976af38b)) - Mihir Rabade
- update capa lockfile - ([2128eb0](https://github.com/MRDGH2821/copier-mr-mise/commit/2128eb069d19fa179fe0231e77c3526e2d14342c)) - MRDGH2821
- merge pull request #151 from MRDGH2821/MRDGH2821/fix/docs-guard-pr150 - ([7478eef](https://github.com/MRDGH2821/copier-mr-mise/commit/7478eef2dcd771b245f80a44b53c37c2714a53f9)) - Mihir Rabade

### Refactoring

- clear bun lint warnings in scripts - ([b0d6748](https://github.com/MRDGH2821/copier-mr-mise/commit/b0d6748045ac7b1295f3510406be1b0b0265b515)) - MRDGH2821

### Style

- **(copier)** remove redundant quotes in GitLab docs workflows - ([53aed54](https://github.com/MRDGH2821/copier-mr-mise/commit/53aed549ec09afad545b99aebc418b7a9c238c5c)) - MRDGH2821

### Tests

- fix bun lint errors and warnings in tests - ([04723c2](https://github.com/MRDGH2821/copier-mr-mise/commit/04723c21be6525d9f95d09f634c3518e7ab5b55b)) - MRDGH2821

### Build

- **(mise)** remove releasaurus 1.4.2 - ([0a66aff](https://github.com/MRDGH2821/copier-mr-mise/commit/0a66affd11b44c63158156052017001344dbc3de)) - MRDGH2821
- **(mise)** update pins - ([305f2c0](https://github.com/MRDGH2821/copier-mr-mise/commit/305f2c020b2e2ca15bd76dd158afcc59f80364f5)) - MRDGH2821
- **(mise)** update pins - ([4ba9442](https://github.com/MRDGH2821/copier-mr-mise/commit/4ba94420d646b6239bbcea026cf25cd03c675227)) - MRDGH2821

### Ci

- sync with root - ([a472a5b](https://github.com/MRDGH2821/copier-mr-mise/commit/a472a5b6a2b32afd6e08f272ae68c072cae1100b)) - MRDGH2821

---

## [0.39.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.38.0..v0.39.0) - 2026-12-26

### Bug Fixes

- **(copier)** update renamed question key references - ([b33ec30](https://github.com/MRDGH2821/copier-mr-mise/commit/b33ec301edaae098835a551a29a8942b84125a87)) - MRDGH2821
- **(copier)** add anodizer crates entry and starter src/main.rs - ([a963ad8](https://github.com/MRDGH2821/copier-mr-mise/commit/a963ad852959b576b0445d7aedbe65eefbc2befa)) - MRDGH2821
- **(hk)** pass bun-test when no tests exist - ([c80234b](https://github.com/MRDGH2821/copier-mr-mise/commit/c80234bb6d919f9912cd78d72c3cea79a3a983fc)) - MRDGH2821

### Documentation

- **(copier)** document copier-feedback plugin skill - ([4df02d3](https://github.com/MRDGH2821/copier-mr-mise/commit/4df02d313cd1290fcda451bfb1c26ea785612367)) - MRDGH2821
- **(copier)** record Anodizer split-by-OS ADR and glossary update - ([f4053c5](https://github.com/MRDGH2821/copier-mr-mise/commit/f4053c5e3728a6452f684dbe2007e978a9336627)) - MRDGH2821
- **(copier)** document project slug usage across manifests - ([50f6004](https://github.com/MRDGH2821/copier-mr-mise/commit/50f6004f7102987fca1e0679178a331117d9049e)) - MRDGH2821
- add releasaurus GPG signing research notes - ([cc6183c](https://github.com/MRDGH2821/copier-mr-mise/commit/cc6183cd9d3e71e1537abab52f7bfbca5d2a7d81)) - MRDGH2821

### Features

- **(copier)** add LICENSE section to EditorConfig - ([144318b](https://github.com/MRDGH2821/copier-mr-mise/commit/144318b8ba8c01c33a2beb6f0f75c392977cf3f1)) - MRDGH2821
- **(copier)** add Starlight Docs engine option - ([84f2003](https://github.com/MRDGH2821/copier-mr-mise/commit/84f200301c01807efee3243e148a37343999c477)) - MRDGH2821
- **(copier)** add technical-writing-pro-max router skill - ([0948607](https://github.com/MRDGH2821/copier-mr-mise/commit/09486074b564f3551cc7ddc5272352ca06d16419)) - MRDGH2821
- **(copier)** add copier-feedback skill to agent plugin - ([f042020](https://github.com/MRDGH2821/copier-mr-mise/commit/f042020f1399465d65608cf6ac9bde54235809af)) - MRDGH2821
- **(copier)** use Anodizer partial.by os split builds on GitHub and Forgejo - ([4fba0f1](https://github.com/MRDGH2821/copier-mr-mise/commit/4fba0f1d0dae91725119774aaf55f60dd7737929)) - MRDGH2821
- **(hk)** add bun linter - ([391cdc3](https://github.com/MRDGH2821/copier-mr-mise/commit/391cdc3af25ca530f95b784bb6b53ff09c995f30)) - MRDGH2821

### Miscellaneous Chores

- **(copier)** deduplicate overlapping Capa rules - ([9fac458](https://github.com/MRDGH2821/copier-mr-mise/commit/9fac458b6cbd6efa0ce85a77a04cff3f3da2b908)) - MRDGH2821
- **(cspell)** add releasaurus dictionary terms - ([cf52600](https://github.com/MRDGH2821/copier-mr-mise/commit/cf5260031979fd768ed38edd64aaa3321d8f2170)) - MRDGH2821
- **(hk)** reduce hk output noise for agent runs - ([2c3dbfa](https://github.com/MRDGH2821/copier-mr-mise/commit/2c3dbfa9b76eec2415928141a81a99397aa18853)) - MRDGH2821
- **(main)** release copier-mr-mise v0.39.0 - ([fbc263e](https://github.com/MRDGH2821/copier-mr-mise/commit/fbc263e2472380db97c7003c24070c100b2ed90f)) - Mihir Rabade
- merge pull request #121 from MRDGH2821/chore/release-v0.38.0 - ([45930af](https://github.com/MRDGH2821/copier-mr-mise/commit/45930afb99c7c157d948c6361de174d564749111)) - Mihir Rabade
- merge pull request #122 from MRDGH2821/automation/mise-tool-updates - ([22d28c7](https://github.com/MRDGH2821/copier-mr-mise/commit/22d28c71589beb79f783ccf1092e1c11e0425c8c)) - Mihir Rabade
- merge pull request #131 from MRDGH2821/MRDGH2821/chore/dedupe-capa-rules - ([15f637c](https://github.com/MRDGH2821/copier-mr-mise/commit/15f637c70fc1dea07550eea345dc5c69c1d2f8f1)) - Mihir Rabade
- Merge pull request #123 from MRDGH2821/automation/mise-tool-updates - ([a2bebc4](https://github.com/MRDGH2821/copier-mr-mise/commit/a2bebc4fd5fa87d61db588729ff4ccf13cd397bb)) - Mihir Rabade
- merge pull request #132 from MRDGH2821/MRDGH2821/chore/quiet-hk-agent-output - ([2fd0799](https://github.com/MRDGH2821/copier-mr-mise/commit/2fd07998c9a36f600608e956ea4cb9b32e7bd881)) - Mihir Rabade
- merge pull request #133 from MRDGH2821/automation/mise-tool-updates - ([1089127](https://github.com/MRDGH2821/copier-mr-mise/commit/108912730d574e45875f0eb441662dd2e63516c3)) - Mihir Rabade
- merge pull request #138 from MRDGH2821/MRDGH2821/fix/rename-question-keys - ([7adf008](https://github.com/MRDGH2821/copier-mr-mise/commit/7adf008ad362e26aab18c3228ffb9605a4559c05)) - Mihir Rabade
- merge pull request #140 from MRDGH2821/MRDGH2821/feat/capa-twpm-router - ([065ebcb](https://github.com/MRDGH2821/copier-mr-mise/commit/065ebcbe8684422b2bca0c657532fd4a77fbef21)) - Mihir Rabade
- merge pull request #144 from MRDGH2821/MRDGH2821/feat/plugin-copier-feedback - ([28bbd14](https://github.com/MRDGH2821/copier-mr-mise/commit/28bbd1422e98d68a4d2d7ab9fc0a8f642609d30a)) - Mihir Rabade
- merge pull request #143 from MRDGH2821/MRDGH2821/docs/anodizer-split-builds-adr - ([8763b94](https://github.com/MRDGH2821/copier-mr-mise/commit/8763b9473775bd9ba8a9b293384676930f3e914a)) - Mihir Rabade
- merge pull request #141 from MRDGH2821/MRDGH2821/fix/rust-anodizer-starter - ([b788af8](https://github.com/MRDGH2821/copier-mr-mise/commit/b788af8a01ddbb9a6f5376e273a148a7fabab47c)) - Mihir Rabade
- merge pull request #142 from MRDGH2821/MRDGH2821/fix/hk-bun-test-no-tests - ([0e03d38](https://github.com/MRDGH2821/copier-mr-mise/commit/0e03d38500fb192bef5847d0472bf0b1e85b660e)) - Mihir Rabade
- merge pull request #145 from MRDGH2821/MRDGH2821/feat/anodizer-split-builds - ([aff653c](https://github.com/MRDGH2821/copier-mr-mise/commit/aff653c59b917091ed2f849c3b39563a359eb744)) - Mihir Rabade
- add releasaurus configuration - ([29bce3e](https://github.com/MRDGH2821/copier-mr-mise/commit/29bce3e55c69d27f8650da30f03efeff928905a5)) - MRDGH2821
- merge pull request #146 from MRDGH2821/MRDGH2821/refactor/use-project-slug - ([72edda7](https://github.com/MRDGH2821/copier-mr-mise/commit/72edda794ea5a1553082705e554053773e8f651f)) - Mihir Rabade
- match git-cliff changelog format in releasaurus - ([4a9cc25](https://github.com/MRDGH2821/copier-mr-mise/commit/4a9cc258f444a35a969a7a909d2486c948b677db)) - MRDGH2821
- merge pull request #147 from MRDGH2821/MRDGH2821/chore/releasaurus-changelog-format - ([b1b89be](https://github.com/MRDGH2821/copier-mr-mise/commit/b1b89be7f7e91d2a1c550c51f202af80df86cb08)) - Mihir Rabade
- merge pull request #148 from MRDGH2821/releasaurus-release-main - ([84bc623](https://github.com/MRDGH2821/copier-mr-mise/commit/84bc623aa98127fb628b07291eca6f47c1abdff9)) - Mihir Rabade

### Refactoring

- **(copier)** rename question keys - ([b62a9b9](https://github.com/MRDGH2821/copier-mr-mise/commit/b62a9b9ddca7941de61533a6c47d5d84f356d80e)) - MRDGH2821
- **(copier)** rename feedback skill to file-copier-mr-mise-feedback - ([caaa287](https://github.com/MRDGH2821/copier-mr-mise/commit/caaa287164038ed5052c29339bc675285054d83b)) - MRDGH2821
- **(copier)** use project slug for repo and package names - ([e1012cf](https://github.com/MRDGH2821/copier-mr-mise/commit/e1012cf8f995170f27b3d1d63fb20fcb8255d561)) - MRDGH2821
- make rust code into a template - ([6c52675](https://github.com/MRDGH2821/copier-mr-mise/commit/6c52675c8f5284bc31d82c08232006b278315fb2)) - MRDGH2821

### Build

- **(mise)** update tool versions - ([ed67121](https://github.com/MRDGH2821/copier-mr-mise/commit/ed671212f098701fd9b3e5e9444c82634d8589ac)) - github-actions[bot]
- **(mise)** update tool versions - ([3884d19](https://github.com/MRDGH2821/copier-mr-mise/commit/3884d1935f6714ea6a9958926a1eb8e897886085)) - github-actions[bot]
- **(mise)** update tool versions - ([10562bf](https://github.com/MRDGH2821/copier-mr-mise/commit/10562bf3d8d2cbb7961207c605c0a91f9c2dead4)) - github-actions[bot]
- **(mise)** update tools - ([39921d0](https://github.com/MRDGH2821/copier-mr-mise/commit/39921d08971b848c62da8816eb886633adbdd866)) - MRDGH2821
- **(mise)** update versions - ([2d927a8](https://github.com/MRDGH2821/copier-mr-mise/commit/2d927a82e4ecef0552764d4e1ed714223e306fc6)) - MRDGH2821
- **(mise)** add releasaurus 1.4.2 - ([7bc11c9](https://github.com/MRDGH2821/copier-mr-mise/commit/7bc11c9a98a7d73c478a087beb95c1f6b62a9e53)) - MRDGH2821

---

## [0.38.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.37.5..v0.38.0) - 2026-12-22

### Bug Fixes

- **(copier)** add --no-deps to mise exec commands - ([6450c42](https://github.com/MRDGH2821/copier-mr-mise/commit/6450c42b3373610ecd216738555513ce7697d0bd)) - MRDGH2821
- **(mise)** drop shadowed prepare task from ai.toml - ([e9f6014](https://github.com/MRDGH2821/copier-mr-mise/commit/e9f60140a7ef092df026c3b925721d47b0557b4f)) - MRDGH2821
- fix file list in tombi - ([6870633](https://github.com/MRDGH2821/copier-mr-mise/commit/6870633ccd076f818ec02accb25cfa99b806f097)) - MRDGH2821

### Documentation

- **(copier)** correct stale claims and version pins in docs - ([717d4d0](https://github.com/MRDGH2821/copier-mr-mise/commit/717d4d023b1bff575dbe4ba24a55cc3944895eac)) - MRDGH2821
- **(copier)** document the Rust CLI stack - ([38eec72](https://github.com/MRDGH2821/copier-mr-mise/commit/38eec72e6f8603a7108ec8081eddf635ef6058f2)) - MRDGH2821
- **(mise)** document default pinning and check mode - ([7b65a08](https://github.com/MRDGH2821/copier-mr-mise/commit/7b65a0814b92b811674aac5c561f5aa2e84b89ab)) - MRDGH2821
- **(mise)** document update-ci-refs task and refpinner scope - ([21288bb](https://github.com/MRDGH2821/copier-mr-mise/commit/21288bbbcdc800968bdca9a22fa35404b67334ad)) - MRDGH2821

### Features

- **(hk)** add sync-pins step in template_checks group - ([f1bbaf0](https://github.com/MRDGH2821/copier-mr-mise/commit/f1bbaf06c82cab95a80b23f8557c62b87cab9510)) - MRDGH2821
- **(hk)** match jinja templates in sync-pins step - ([098c64f](https://github.com/MRDGH2821/copier-mr-mise/commit/098c64f224a296c366341261faf841d7e881136e)) - MRDGH2821
- **(mise)** pin tools by default and add check mode - ([5eb56e5](https://github.com/MRDGH2821/copier-mr-mise/commit/5eb56e503d9685922ac7ad0b2aa331366012b6e0)) - MRDGH2821
- **(mise)** include jinja templates in tool pin sync - ([b51ac7e](https://github.com/MRDGH2821/copier-mr-mise/commit/b51ac7e2777e0c22b88a75a7e3e1b7eb4461cad0)) - MRDGH2821
- **(mise)** add update-ci-refs task using refpinner - ([1e480b3](https://github.com/MRDGH2821/copier-mr-mise/commit/1e480b3761fc60c43c01589008ba42af87b4bad7)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #115 from MRDGH2821/chore/release-v0.37.5 - ([30e1d15](https://github.com/MRDGH2821/copier-mr-mise/commit/30e1d15fe110a55072ead4fa875f2d21aef3dd68)) - Mihir Rabade
- add linter config - ([23068d4](https://github.com/MRDGH2821/copier-mr-mise/commit/23068d4424f3129043ddf504b25326d735a66e0d)) - MRDGH2821

### Build

- **(mise)** update versions - ([2ca7b9c](https://github.com/MRDGH2821/copier-mr-mise/commit/2ca7b9c3a01f40043f979db71f7ba136f1ce53cb)) - MRDGH2821
- **(mise)** update template rust tool pins - ([4942191](https://github.com/MRDGH2821/copier-mr-mise/commit/494219158399861ca3e5d140de0040b3b0f8b8b1)) - MRDGH2821
- **(mise)** update pins - ([cc227f3](https://github.com/MRDGH2821/copier-mr-mise/commit/cc227f3dbfd9415320aafd552ec73fc2294ea509)) - MRDGH2821
- update engine version - ([b6c3dd8](https://github.com/MRDGH2821/copier-mr-mise/commit/b6c3dd803c63d09e3156154b69ecc28672977cac)) - MRDGH2821

### Ci

- update refs - ([f2014f3](https://github.com/MRDGH2821/copier-mr-mise/commit/f2014f3875bacb4f4d6a58804fe1aa8667b716b6)) - MRDGH2821
- update refs - ([00dd5b1](https://github.com/MRDGH2821/copier-mr-mise/commit/00dd5b1882bb59d9192e4cd8f2414d31cfdc001d)) - MRDGH2821

---

## [0.37.5](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.37.4..v0.37.5) - 2026-12-19

### Bug Fixes

- **(copier)** gate rust-cli-release rule on Rust and CLI answers - ([1386d08](https://github.com/MRDGH2821/copier-mr-mise/commit/1386d086a2a1b878c45182827aba90e9965f3141)) - MRDGH2821
- **(mise)** extend tombi schema matches to .config paths - ([c45a463](https://github.com/MRDGH2821/copier-mr-mise/commit/c45a463cde1e8260c13a389a3cf5f27cd89619c5)) - MRDGH2821
- ignore .agents folder from jscpd - ([a0c2d7a](https://github.com/MRDGH2821/copier-mr-mise/commit/a0c2d7aaf2c69b722a5884c63fe737954fea188f)) - MRDGH2821

### Documentation

- **(copier)** refresh template Jinja list in agent docs - ([9e81336](https://github.com/MRDGH2821/copier-mr-mise/commit/9e81336328dbe5098711a21071f4e2b61eadb5b6)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #113 from MRDGH2821/chore/release-v0.37.4 - ([47d89c1](https://github.com/MRDGH2821/copier-mr-mise/commit/47d89c1cfda33aeb877e242730d12cacbe5c9666)) - Mihir Rabade
- merge pull request #114 from MRDGH2821/MRDGH2821/fix/cli-release-rule-gating - ([3fe2d40](https://github.com/MRDGH2821/copier-mr-mise/commit/3fe2d406734727b9d8074932c939c247f55a9fb1)) - Mihir Rabade

### Tests

- **(copier)** render remaining Copier tests through mise - ([03dff44](https://github.com/MRDGH2821/copier-mr-mise/commit/03dff4432aa7c028853fcf7b78538c151b8bcaeb)) - MRDGH2821

---

## [0.37.4](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.37.3..v0.37.4) - 2026-12-19

### Bug Fixes

- **(copier)** avoid trim_blocks newline joins in templates - ([0b6f1ce](https://github.com/MRDGH2821/copier-mr-mise/commit/0b6f1ce2d097890bdc1cf81e84092b27faa92dd2)) - MRDGH2821

### Documentation

- **(copier)** add Jinja whitespace research and prototype - ([89ce60b](https://github.com/MRDGH2821/copier-mr-mise/commit/89ce60b9a4df87b64850697c0784478dfa0bbb80)) - MRDGH2821
- **(copier)** remove throwaway Jinja whitespace prototype - ([c43381e](https://github.com/MRDGH2821/copier-mr-mise/commit/c43381e0cb164b0faef1aac5137db56c42711cd2)) - MRDGH2821
- record AI-assisted template rendering work - ([81e1d64](https://github.com/MRDGH2821/copier-mr-mise/commit/81e1d64cb3d1c2abd84588af8b565e59ce7b1d07)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #111 from MRDGH2821/MRDGH2821/chore/release-v0.37.3 - ([11cc5d4](https://github.com/MRDGH2821/copier-mr-mise/commit/11cc5d4529d46cf901bf4088cf483f582b3d3bfe)) - Mihir Rabade
- merge pull request #112 from MRDGH2821/MRDGH2821/fix/template-render-formatting - ([700cc5e](https://github.com/MRDGH2821/copier-mr-mise/commit/700cc5eb7048dbf9a492cfa9d73e09a095dbf21a)) - Mihir Rabade

### Style

- **(copier)** sync rendered YAML formatting - ([9b8a792](https://github.com/MRDGH2821/copier-mr-mise/commit/9b8a7927c4927c3e75271c29c66064db4114f7d4)) - MRDGH2821
- **(copier)** sync rendered TOML formatting - ([6661037](https://github.com/MRDGH2821/copier-mr-mise/commit/6661037d31f3c83139e0b81d9b87c21ee49c4788)) - MRDGH2821
- **(copier)** remove rendered README trailing blank line - ([a1131ce](https://github.com/MRDGH2821/copier-mr-mise/commit/a1131ce3d32dc5f199f469e93f63f96860d80fcb)) - MRDGH2821
- **(copier)** put Jinja block tags on own lines in capa config - ([ab72f4b](https://github.com/MRDGH2821/copier-mr-mise/commit/ab72f4b2b38bcef91831b435cbbbd00699bf748e)) - MRDGH2821
- **(copier)** put Jinja block tags on own lines in remaining templates - ([ba65dfa](https://github.com/MRDGH2821/copier-mr-mise/commit/ba65dfaf3f0b1b4b5806f2de97db33c9a7870dde)) - MRDGH2821
- **(hk)** align rendered hk.pkl import spacing - ([73a6664](https://github.com/MRDGH2821/copier-mr-mise/commit/73a66643a95a3ab65f0b5bc16fa8f62fd3936b9c)) - MRDGH2821

---

## [0.37.3](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.37.2..v0.37.3) - 2026-12-18

### Bug Fixes

- fix config syntax - ([2b32481](https://github.com/MRDGH2821/copier-mr-mise/commit/2b324814a13de56999529267ee7ab881709d3d31)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #110 from MRDGH2821/chore/release-v0.37.0 - ([a8c5efe](https://github.com/MRDGH2821/copier-mr-mise/commit/a8c5efe197ab0f8ace91792a64e99191c2e77668)) - Mihir Rabade

### Build

- **(mise)** update tools - ([8eb6a30](https://github.com/MRDGH2821/copier-mr-mise/commit/8eb6a300b7bfad197f0386b22389e4033e6a3f40)) - MRDGH2821

---

## [0.37.2](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.37.1..v0.37.2) - 2026-12-18

### Bug Fixes

- **(copier)** ignore false-positive Lychee action URL - ([7b833e3](https://github.com/MRDGH2821/copier-mr-mise/commit/7b833e39a0590dde4e7c96d5fefc92d0288ce210)) - MRDGH2821

---

## [0.37.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.37.0..v0.37.1) - 2026-12-18

### Bug Fixes

- **(jscpd)** deduplicate Copier test helpers - ([0be7630](https://github.com/MRDGH2821/copier-mr-mise/commit/0be76302f8f24c5c129febadeb32e3630749113e)) - MRDGH2821
- add repo name & url - ([3dda9c6](https://github.com/MRDGH2821/copier-mr-mise/commit/3dda9c60148d79cf95ae05c56bfb716798d49fcc)) - MRDGH2821

### Tests

- **(copier)** use mise exec for template rendering - ([38b725e](https://github.com/MRDGH2821/copier-mr-mise/commit/38b725e77405f7f2ec389b2594c2f71d0dce3f1c)) - MRDGH2821

---

## [0.37.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.36.0..v0.37.0) - 2026-12-18

### Bug Fixes

- **(copier)** only ryl-format migration YAMLs that exist - ([a067076](https://github.com/MRDGH2821/copier-mr-mise/commit/a0670763bec0dba230e24c138f681868ec0657ee)) - MRDGH2821
- **(copier)** format only existing migration YAML with ryl - ([17e3b33](https://github.com/MRDGH2821/copier-mr-mise/commit/17e3b33f62147363b2bc36f4d9171431e8c96aae)) - MRDGH2821

### Documentation

- **(copier)** add CLI release stack glossary terms - ([ead5b97](https://github.com/MRDGH2821/copier-mr-mise/commit/ead5b97850aaef29f66f93de77e61ca6951f5bc5)) - MRDGH2821
- **(copier)** add CLI Releasing section to generated CONTRIBUTING - ([eb22807](https://github.com/MRDGH2821/copier-mr-mise/commit/eb22807b20c974a6cd2e45fbf8945fba140a40e7)) - MRDGH2821
- **(copier)** align prepare-release with PR/tag release flow - ([711d403](https://github.com/MRDGH2821/copier-mr-mise/commit/711d40307a8bcefe71b0dfb233da6e574c8b614a)) - MRDGH2821
- **(copier)** keep prepare-release skill free of anodizer - ([ae435b4](https://github.com/MRDGH2821/copier-mr-mise/commit/ae435b4692886b59980dddb8daf0b28d6c22e7a2)) - MRDGH2821
- **(copier)** document config-directory capa rule - ([78e5af6](https://github.com/MRDGH2821/copier-mr-mise/commit/78e5af6487d572c50f1c054255d0a12ededf2128)) - MRDGH2821
- **(hk)** sync hk 2.17.0 import, version, and step docs - ([c5d6861](https://github.com/MRDGH2821/copier-mr-mise/commit/c5d6861aef8c048e395e2df832be1b1c14336701)) - MRDGH2821
- align Copier question names with q-prefixed keys - ([9ae2a41](https://github.com/MRDGH2821/copier-mr-mise/commit/9ae2a419040a851f9d70a0c404b3d01e099bceee)) - MRDGH2821

### Features

- **(copier)** add question about building cli - ([9cc906c](https://github.com/MRDGH2821/copier-mr-mise/commit/9cc906cfcf8b850d8d1e42fee1988163a8931dc3)) - MRDGH2821
- **(copier)** add computed project_slug for package naming - ([5eb0073](https://github.com/MRDGH2821/copier-mr-mise/commit/5eb007309f1afc5492094f92960e03f9bfab4058)) - MRDGH2821
- **(copier)** replace cargo-dist CLI stack with lean anodizer - ([7d574f5](https://github.com/MRDGH2821/copier-mr-mise/commit/7d574f5356c0c9d35e548e73079a3a09d5b186f7)) - MRDGH2821
- **(copier)** add Forgejo tag-only Rust CLI Release without packslip - ([c0f8eef](https://github.com/MRDGH2821/copier-mr-mise/commit/c0f8eefdc377319e6449a9b520b034fa8c1cdca4)) - MRDGH2821
- **(copier)** add GitLab Rust CLI Release with packslip OIDC - ([c5f90c5](https://github.com/MRDGH2821/copier-mr-mise/commit/c5f90c56dbceae7d9fd1a78d6c077706bcbed304)) - MRDGH2821
- **(copier)** gate Rust CLI Release guidance as a Capa rule - ([0ecd523](https://github.com/MRDGH2821/copier-mr-mise/commit/0ecd523759fca8378d771622e53cbf63eb1febc5)) - MRDGH2821
- **(copier)** add capa config-directory rule - ([6331fec](https://github.com/MRDGH2821/copier-mr-mise/commit/6331fec99c44211acda891c380326e3f9660908a)) - MRDGH2821
- **(github)** set cargo-tests workflow display name to Cargo Multiplatform Test - ([0534e9f](https://github.com/MRDGH2821/copier-mr-mise/commit/0534e9f28651aa1e9ca89c2dc065da9edef5109a)) - MRDGH2821
- **(github)** add packslip two-job sign to Rust CLI Release - ([1b25659](https://github.com/MRDGH2821/copier-mr-mise/commit/1b256597169550db0b5716bce8e4d510988488c0)) - MRDGH2821
- add ai plugins for making cli - ([c34c6c7](https://github.com/MRDGH2821/copier-mr-mise/commit/c34c6c76160246989f36a177c791eb6ac9596499)) - MRDGH2821

### Miscellaneous Chores

- **(copier)** format capa config before restore - ([0735e39](https://github.com/MRDGH2821/copier-mr-mise/commit/0735e39888e5cf7b27e0ff1c88dbc31651dbe71e)) - MRDGH2821
- **(copier)** merge #101 slug and GitHub Rust CLI Release - ([07361e0](https://github.com/MRDGH2821/copier-mr-mise/commit/07361e0df3108118933bccf6f8c07779e5198a4f)) - MRDGH2821
- **(copier)** merge #102 Cargo Multiplatform Test naming - ([66ffdf0](https://github.com/MRDGH2821/copier-mr-mise/commit/66ffdf04fbed8b59575c9dccdc0f529092f1727c)) - MRDGH2821
- **(cspell)** update word list - ([2b0f906](https://github.com/MRDGH2821/copier-mr-mise/commit/2b0f9067cc9d75520068ea510c74bbb3045648a1)) - MRDGH2821
- add cargo releases & packslip sigstore - ([f226cef](https://github.com/MRDGH2821/copier-mr-mise/commit/f226cefce5ac6ff0d34359a74b09b0bddb1ea562)) - MRDGH2821
- merge pull request #109 from MRDGH2821/MRDGH2821/feat/anodizer-cli-release-fix-authors - ([2c7f99d](https://github.com/MRDGH2821/copier-mr-mise/commit/2c7f99ddc1a4cded21fe2f0771acf40cbc7b895d)) - Mihir Rabade

### Refactoring

- **(copier)** prefix question keys with q for Jinja-safe names - ([adfb633](https://github.com/MRDGH2821/copier-mr-mise/commit/adfb63399355dd01bf7b0bc4ddc32a0bce48a107)) - MRDGH2821
- **(copier)** move .config/ recommendation into capa rule - ([ccaaffa](https://github.com/MRDGH2821/copier-mr-mise/commit/ccaaffa5ae7baeb19866b573c3daca6833ad0020)) - MRDGH2821
- rename question keys - ([8dd2f17](https://github.com/MRDGH2821/copier-mr-mise/commit/8dd2f1795d6a1fb048445f93f3b335b1ca2e9de3)) - MRDGH2821
- move anodizer in rust.toml - ([1868083](https://github.com/MRDGH2821/copier-mr-mise/commit/18680831b5591ca5535f2f726924348c7570424e)) - MRDGH2821

### Revert

- **(copier)** drop prepare-release skill release-flow edits - ([b297818](https://github.com/MRDGH2821/copier-mr-mise/commit/b297818d93f109b1262d2a6b447a285bd4489b23)) - MRDGH2821

### Tests

- **(copier)** use q-prefixed answer keys in copy fixtures - ([b5ffa50](https://github.com/MRDGH2821/copier-mr-mise/commit/b5ffa50100652c2bd651ddf0ed3b89f25c762f71)) - MRDGH2821
- **(copier)** cover CLI on/off anodizer release render - ([f5c9c6d](https://github.com/MRDGH2821/copier-mr-mise/commit/f5c9c6da09b2748c281acc4030153d28c39a07dc)) - MRDGH2821
- **(copier)** isolate Copier test spawns from hook GIT_* env - ([bdcd110](https://github.com/MRDGH2821/copier-mr-mise/commit/bdcd110e60025aad88830861ca6f021db0f038ce)) - MRDGH2821
- **(copier)** cover Cargo Multiplatform Test name and CLI gating - ([2c1c865](https://github.com/MRDGH2821/copier-mr-mise/commit/2c1c86587751786d9fcad9f7e547212ac2f11577)) - MRDGH2821
- **(copier)** assert packslip slug globs on GitHub Rust CLI Release - ([c55cc82](https://github.com/MRDGH2821/copier-mr-mise/commit/c55cc8246d957cef5cf8b0adbd97e9dbb36c4bd0)) - MRDGH2821
- **(copier)** cover Forgejo CLI release and CONTRIBUTING Releasing - ([8b98a39](https://github.com/MRDGH2821/copier-mr-mise/commit/8b98a392042b25b43b4d77a80f9c03fa8310a884)) - MRDGH2821
- **(copier)** cover GitLab CLI release and prepare-release skill text - ([ac151c5](https://github.com/MRDGH2821/copier-mr-mise/commit/ac151c5caf2e11b782dc612c15d541fa26af6181)) - MRDGH2821
- **(copier)** cover capa rust-cli-release rule gate and generic skill - ([f0b1704](https://github.com/MRDGH2821/copier-mr-mise/commit/f0b1704a06afb0881e13fffa22bc515f26113cdc)) - MRDGH2821
- **(copier)** cover config-directory rule render - ([6609e6a](https://github.com/MRDGH2821/copier-mr-mise/commit/6609e6afbf81380c1995122568b1f49017f0a617)) - MRDGH2821
- **(copier)** update rust anodizer config coverage - ([42958ea](https://github.com/MRDGH2821/copier-mr-mise/commit/42958ea84480a47ae5e64d7481bd9bceb4bda0ae)) - MRDGH2821

### Build

- **(mise)** update versions - ([b0202fb](https://github.com/MRDGH2821/copier-mr-mise/commit/b0202fb97272f61b752767c10fb53b89c615c39e)) - MRDGH2821

### Ci

- update refs - ([aeab015](https://github.com/MRDGH2821/copier-mr-mise/commit/aeab0150b6b4dd35ee281e18627822feb8905614)) - MRDGH2821

---

## [0.36.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.35.4..v0.36.0) - 2026-12-16

### Features

- **(hk)** add uv_lock step to python group in template - ([4e1635c](https://github.com/MRDGH2821/copier-mr-mise/commit/4e1635c1d713f93e5b535268b31fca9165ab714b)) - MRDGH2821
- **(hk)** add hk-validate, ryl-markdown-format, and repo builtins - ([8a3b9ff](https://github.com/MRDGH2821/copier-mr-mise/commit/8a3b9ffcffbbe2e84090434e9a4feb62d73bba7d)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #95 from MRDGH2821/MRDGH2821/fix/ryl-migrate-existing-config - ([4439147](https://github.com/MRDGH2821/copier-mr-mise/commit/44391473d37b8fe6f7ae0e81ff6197daeed15fce)) - Mihir Rabade
- merge pull request #92 from MRDGH2821/automation/mise-tool-updates - ([5dda39e](https://github.com/MRDGH2821/copier-mr-mise/commit/5dda39e9d022dc1ced96a4d0cbc326dc4e8ad2b6)) - Mihir Rabade
- update capa lockfile - ([305f334](https://github.com/MRDGH2821/copier-mr-mise/commit/305f334ba80a307c7d4437fac84678b0fbc40aa8)) - MRDGH2821

### Refactoring

- **(hk)** import MrHkHooks via hk git module - ([b4d8ce6](https://github.com/MRDGH2821/copier-mr-mise/commit/b4d8ce615f0d9b9ddbeebcefcbf39b6d14b6849f)) - MRDGH2821

### Style

- format files - ([b74b118](https://github.com/MRDGH2821/copier-mr-mise/commit/b74b11836900c9707c843dfe52ba86e79585ef61)) - MRDGH2821

### Tests

- **(hk)** add unit test for bump-hk-template script - ([1c81c9e](https://github.com/MRDGH2821/copier-mr-mise/commit/1c81c9ebe9ba42703f519e85629e12c0a6e856fe)) - MRDGH2821

### Build

- **(mise)** update tool versions - ([c847416](https://github.com/MRDGH2821/copier-mr-mise/commit/c847416af458ac3a71185ed97b0ee69c36318b82)) - github-actions[bot]
- **(mise)** update template - ([dbef879](https://github.com/MRDGH2821/copier-mr-mise/commit/dbef879c2cb092b0faeb9711682e38957b0e377a)) - MRDGH2821
- **(mise)** allow updating capa to latest release - ([0756fcd](https://github.com/MRDGH2821/copier-mr-mise/commit/0756fcdc306d9d01d402cd93e35da8f1c9ab4e67)) - MRDGH2821
- **(mise)** update tool versions - ([dde0eee](https://github.com/MRDGH2821/copier-mr-mise/commit/dde0eeec75599c4c658504812a86ee95aa716fa0)) - MRDGH2821

---

## [0.35.4](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.35.3..v0.35.4) - 2026-12-15

### Bug Fixes

- **(copier)** use ryl --migrate-stdout without --migrate-from - ([76afe71](https://github.com/MRDGH2821/copier-mr-mise/commit/76afe7199cf06476ff2e66fe901a8ec3db5857fe)) - MRDGH2821

### Documentation

- **(copier)** document ryl --migrate-stdout migration flow - ([a6da595](https://github.com/MRDGH2821/copier-mr-mise/commit/a6da595fca06c29c2be904cf9c18b08d7bc67233)) - MRDGH2821

---

## [0.35.3](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.35.2..v0.35.3) - 2026-12-15

### Bug Fixes

- ensure latest version of ryl is run and old configs are deleted - ([1928912](https://github.com/MRDGH2821/copier-mr-mise/commit/1928912c210c45428aeae9e7bd1aa24439a1c857)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #93 from MRDGH2821/MRDGH2821/fix/index-migration-conflicts - ([2999748](https://github.com/MRDGH2821/copier-mr-mise/commit/2999748939816254f7acabcf57f0048e26f54067)) - Mihir Rabade

---

## [0.35.2](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.35.1..v0.35.2) - 2026-12-14

### Bug Fixes

- **(copier)** register unmerged git index stages on migration conflicts - ([aa68bca](https://github.com/MRDGH2821/copier-mr-mise/commit/aa68bca11edd10e0a7fdd7af4c0f8eb7a4f654b5)) - MRDGH2821

### Documentation

- **(copier)** document git index conflict stage registration - ([969bf9b](https://github.com/MRDGH2821/copier-mr-mise/commit/969bf9bab119c09dd042c42b47a93d3bd254dc15)) - MRDGH2821
- **(megalinter)** pin historical zensical lockfile links to v0.35.0 - ([42b0837](https://github.com/MRDGH2821/copier-mr-mise/commit/42b08376b400883cee25d8582d0a618bb031ed70)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #90 from MRDGH2821/chore/release-v0.35.1 - ([a5e76e2](https://github.com/MRDGH2821/copier-mr-mise/commit/a5e76e2f66ab756a776c7546c0e75eeb50b3ad96)) - Mihir Rabade
- merge pull request #91 from MRDGH2821/MRDGH2821/fix/research-lockfile-links - ([8a896b4](https://github.com/MRDGH2821/copier-mr-mise/commit/8a896b445ad4a93298f8474fafe172cb594283d4)) - Mihir Rabade

---

## [0.35.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.35.0..v0.35.1) - 2026-12-13

### Bug Fixes

- **(copier)** add v0.35.1 Capa migration with POSIX backups - ([75c9db2](https://github.com/MRDGH2821/copier-mr-mise/commit/75c9db27b581fa23eac87147f7af66abac022592)) - MRDGH2821
- **(copier)** update pre-v0.35.1 migrations to POSIX staging and backups - ([4510b24](https://github.com/MRDGH2821/copier-mr-mise/commit/4510b248937b0f3efd821d52312564d816146610)) - MRDGH2821
- **(copier)** guard v0.10.0 ryl and v0.16.0 oxfmt migrations - ([e8dfbb8](https://github.com/MRDGH2821/copier-mr-mise/commit/e8dfbb813cada45d47cbb214cd362cd710f1034b)) - MRDGH2821
- **(copier)** remove legacy treefmt config and workflow in migrations - ([ee12115](https://github.com/MRDGH2821/copier-mr-mise/commit/ee12115c5f2f29d30db4cf127278b8ef537213e3)) - MRDGH2821
- **(copier)** convert Capa config.toml to YAML and avoid .bak overwrites - ([07d25dd](https://github.com/MRDGH2821/copier-mr-mise/commit/07d25dd0dc022a3baf2ab5a8c802fec169e17f02)) - MRDGH2821
- **(copier)** merge differing migrated files inline with git merge-file - ([a10a0cd](https://github.com/MRDGH2821/copier-mr-mise/commit/a10a0cdcc5ecaed12f9430daec0fca609b6f62a1)) - MRDGH2821
- **(megalinter)** ignore Forgejo action URLs in lychee - ([b6c74f0](https://github.com/MRDGH2821/copier-mr-mise/commit/b6c74f0a6a813f8486f23e015e807ab8453d9dc8)) - MRDGH2821

### Documentation

- **(copier)** document v0.35.1 migration and backup strategy - ([079780d](https://github.com/MRDGH2821/copier-mr-mise/commit/079780dc9966f5604ca12c6b4f9b0122b8cf594a)) - MRDGH2821
- **(copier)** update migration docs and ADR for pre-v0.35.1 fixes - ([b30e968](https://github.com/MRDGH2821/copier-mr-mise/commit/b30e968e93056e80903f34917155835993e318c8)) - MRDGH2821
- **(copier)** document v0.10.0 ryl and v0.16.0 oxfmt migration guards - ([fe4b7d0](https://github.com/MRDGH2821/copier-mr-mise/commit/fe4b7d0882779051b2e9af96367e5bacb9be9b31)) - MRDGH2821
- **(copier)** update migration docs and ADR for unversioned migrations - ([db196f7](https://github.com/MRDGH2821/copier-mr-mise/commit/db196f78d65912fbf1d6a782ff453cb715f20a1b)) - MRDGH2821
- **(copier)** update migration reference table for consolidated steps - ([fbec89a](https://github.com/MRDGH2821/copier-mr-mise/commit/fbec89a523f9fcc9ca17e409c5a06c32ec2753a2)) - MRDGH2821
- **(copier)** update migration table for removed treefmt files - ([67ae436](https://github.com/MRDGH2821/copier-mr-mise/commit/67ae4364a2f7e2646221920f042e261c37864434)) - MRDGH2821
- **(copier)** document yq TOML-to-YAML conversion and numbered .bak fallback - ([063513d](https://github.com/MRDGH2821/copier-mr-mise/commit/063513d5fa2926ed00de24dd01fb24dd46c08a42)) - MRDGH2821
- **(copier)** document git merge-file migration strategy - ([607b4b9](https://github.com/MRDGH2821/copier-mr-mise/commit/607b4b9c02bc200943640ee0b9750880c9cbabdd)) - MRDGH2821
- **(jscpd)** ignore intentional duplicate blocks in docs - ([c1737f5](https://github.com/MRDGH2821/copier-mr-mise/commit/c1737f53c09418d05ac2b98d74d0d66fcfc8a006)) - MRDGH2821
- **(megalinter)** disable MD046 around Zensical tab blocks - ([5fcf63b](https://github.com/MRDGH2821/copier-mr-mise/commit/5fcf63b2aca22e1939b29ea6aaba033cde2cb3c4)) - MRDGH2821
- fix broken branch and typos reference links - ([059bc00](https://github.com/MRDGH2821/copier-mr-mise/commit/059bc00ceefce96c9a601c4e1a3619f17936fe41)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #85 from MRDGH2821/chore/release-v0.35.0 - ([8dd7df5](https://github.com/MRDGH2821/copier-mr-mise/commit/8dd7df5ab0085f672ae8bc56e629c491426b1490)) - Mihir Rabade
- update lockfiles - ([c63c5a8](https://github.com/MRDGH2821/copier-mr-mise/commit/c63c5a888f326b8440edefd4010690a8a0027577)) - MRDGH2821
- merge pull request #89 from MRDGH2821/MRDGH2821/fix/merge-file-migrations - ([0beec39](https://github.com/MRDGH2821/copier-mr-mise/commit/0beec395995947750fa0522b6c47708bf313c8d0)) - Mihir Rabade

### Refactoring

- **(copier)** make migrations unversioned and drop oxfmt migration - ([ebd92bb](https://github.com/MRDGH2821/copier-mr-mise/commit/ebd92bbd30e4cdd54b747f9aa26649383b0a8a7b)) - MRDGH2821
- **(copier)** consolidate file-move migrations into shared stage and restore steps - ([464d4bc](https://github.com/MRDGH2821/copier-mr-mise/commit/464d4bcea7f15020ecdc89ac57efd080574edb20)) - MRDGH2821

### Tests

- **(copier)** extract shared stageTemplate test helper - ([0002860](https://github.com/MRDGH2821/copier-mr-mise/commit/000286048ee233f4bf04049054675e3ed2e1f2e0)) - MRDGH2821

### Build

- **(mise)** update versions - ([e640f09](https://github.com/MRDGH2821/copier-mr-mise/commit/e640f09e9dcedfd62a4f96325751ea14d567937a)) - MRDGH2821

### Ci

- update refs - ([df0d60f](https://github.com/MRDGH2821/copier-mr-mise/commit/df0d60f98d71bf36b7575466b27ea30dc970a357)) - MRDGH2821

---

## [0.35.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.34.0..v0.35.0) - 2026-12-11

### Bug Fixes

- **(copier)** restore generated Capa config paths - ([3c6d044](https://github.com/MRDGH2821/copier-mr-mise/commit/3c6d04435e84a91e74a308d0df0f0a61d05adf51)) - MRDGH2821
- fix links - ([9267df5](https://github.com/MRDGH2821/copier-mr-mise/commit/9267df5dadac7da02c1634c7c3ae1ebf97dff024)) - MRDGH2821

### Documentation

- capture Zensical docs deploy research - ([db8e075](https://github.com/MRDGH2821/copier-mr-mise/commit/db8e075e7a75e6727699d0c3f5af1ae1f055d5cf)) - MRDGH2821
- add glossary and Docs stack ADRs - ([d584054](https://github.com/MRDGH2821/copier-mr-mise/commit/d5840548de0a921f009c66cd1a620e6fbbd62c31)) - MRDGH2821
- document Repository URL in glossary - ([c3eeb5e](https://github.com/MRDGH2821/copier-mr-mise/commit/c3eeb5e3896aab18301930e772d3d17c94b9710e)) - MRDGH2821
- add Diátaxis documentation site and navigation - ([627451f](https://github.com/MRDGH2821/copier-mr-mise/commit/627451f6d393ff2c61c8d1b06ee932cc30439bcf)) - MRDGH2821
- link Docs site in README - ([5a62445](https://github.com/MRDGH2821/copier-mr-mise/commit/5a624455165ac7efc730aceda54bc7dfa6206af1)) - MRDGH2821
- add agent plugin tutorial and reference updates - ([265f056](https://github.com/MRDGH2821/copier-mr-mise/commit/265f05641b34c0572a52654b88884d08ca16218c)) - MRDGH2821
- correct use_python default in README - ([46d5379](https://github.com/MRDGH2821/copier-mr-mise/commit/46d5379c7ddace332f0ae5ebf4274d34c8ce1fc6)) - MRDGH2821
- explain the generated project's layered tooling stack - ([4ae854f](https://github.com/MRDGH2821/copier-mr-mise/commit/4ae854ff791e3b41a9de14fb133584d998bfd3e3)) - MRDGH2821
- document optional stacks and the missing mise.lock - ([2e55367](https://github.com/MRDGH2821/copier-mr-mise/commit/2e553673bece426c77f75f0b7c0fbfdb077a4821)) - MRDGH2821
- correct glossary and ADR links and reword optional-stacks next steps - ([6daff9c](https://github.com/MRDGH2821/copier-mr-mise/commit/6daff9c015eed8fa0eea39b0322aa64b7428c596)) - MRDGH2821
- expand the CI configuration guide for each CI provider - ([2c38ff4](https://github.com/MRDGH2821/copier-mr-mise/commit/2c38ff4e1d5e5bef277e552dbbea1f6b4cb43ae2)) - MRDGH2821
- document first-run recovery in the first-project tutorial - ([00a4410](https://github.com/MRDGH2821/copier-mr-mise/commit/00a4410b0bbc84f9ba359cfb31ae869a4ed9072c)) - MRDGH2821
- distinguish generated and template agent plugin installs - ([4cad22e](https://github.com/MRDGH2821/copier-mr-mise/commit/4cad22efaa912416c5bf1ee11961b2920f2a2438)) - MRDGH2821
- correct optional stack files and tasks - ([947d226](https://github.com/MRDGH2821/copier-mr-mise/commit/947d226fd8c27e3f62f9ab03aa67d99bcf795cc5)) - MRDGH2821
- describe release bumps for generated projects - ([1e639ee](https://github.com/MRDGH2821/copier-mr-mise/commit/1e639ee5218e932059c79dad983ae590659294f3)) - MRDGH2821
- point the README at the Docs site for Copier questions - ([7f8f306](https://github.com/MRDGH2821/copier-mr-mise/commit/7f8f306ad1359650d4c3faf0c1621ec65880d0e8)) - MRDGH2821
- add how-to guide for hk hooks and MegaLinter - ([0471fee](https://github.com/MRDGH2821/copier-mr-mise/commit/0471fee20bf24dffe93c4a88e75b370277d6028f)) - MRDGH2821
- clarify template config files may be Jinja templates - ([1270ced](https://github.com/MRDGH2821/copier-mr-mise/commit/1270ced639dc3977110e93ff958cdf3a66af8897)) - MRDGH2821
- add how-to guide for configuring the Capa AI stack - ([16d6348](https://github.com/MRDGH2821/copier-mr-mise/commit/16d63484b456785d69d847b77f6ddc0081e57480)) - MRDGH2821
- overhaul reference pages for end users - ([b068fcb](https://github.com/MRDGH2821/copier-mr-mise/commit/b068fcbd4b00f31d790766a47e98322848625765)) - MRDGH2821

### Features

- **(copier)** register documentation skills - ([8bae796](https://github.com/MRDGH2821/copier-mr-mise/commit/8bae7967e033084b0a71311c86e3fa2dd1a15be8)) - MRDGH2821
- **(copier)** add optional use_docs Docs stack - ([628aa99](https://github.com/MRDGH2821/copier-mr-mise/commit/628aa994b9e022d4259e033145e497ff54612e09)) - MRDGH2821
- **(copier)** add repository_url with forge default - ([8225698](https://github.com/MRDGH2821/copier-mr-mise/commit/8225698dc3b5363faf744747d20d4424cb779083)) - MRDGH2821
- **(mise)** read .env files automatically - ([80175c0](https://github.com/MRDGH2821/copier-mr-mise/commit/80175c012e8b2ad4f396fcd26a22c6cc74974e6c)) - MRDGH2821
- add orca files - ([f6ac3ec](https://github.com/MRDGH2821/copier-mr-mise/commit/f6ac3ec5f48b30cbb6767c1738c2279608fd56d3)) - MRDGH2821
- add root Zensical docs site - ([e32775f](https://github.com/MRDGH2821/copier-mr-mise/commit/e32775fa89b8df2f8e1d7a6d893fb26984f1a0fa)) - MRDGH2821

### Miscellaneous Chores

- **(copier)** remove unused repository metadata options - ([2de7390](https://github.com/MRDGH2821/copier-mr-mise/commit/2de7390a2f35ce7443be30533f4c9823a357f2cb)) - MRDGH2821
- **(cspell)** add zensical - ([1c52855](https://github.com/MRDGH2821/copier-mr-mise/commit/1c528557f3bf416d11bb96284ae4ec75e074a8fd)) - MRDGH2821
- **(cspell)** add Diátaxis to dictionary - ([d2e13f1](https://github.com/MRDGH2821/copier-mr-mise/commit/d2e13f191bbcd529c719060404ab8b788466801c)) - MRDGH2821
- **(hk)** exclude placeholder docs from check-placeholders - ([8aa0fbe](https://github.com/MRDGH2821/copier-mr-mise/commit/8aa0fbe369ba6b54005a69f25b5c390d09e64c90)) - MRDGH2821
- **(hk)** exclude the hk and MegaLinter how-to from check-placeholders - ([99881c4](https://github.com/MRDGH2821/copier-mr-mise/commit/99881c4a235558a7431d9e27c51f69d90e7e69bd)) - MRDGH2821
- **(zed)** remove redundant tasks - ([9c1c349](https://github.com/MRDGH2821/copier-mr-mise/commit/9c1c349c5010ad7f6e7d893e0e96a989606476cb)) - MRDGH2821
- merge pull request #68 from MRDGH2821/chore/release-v0.34.0 - ([1eb7f1d](https://github.com/MRDGH2821/copier-mr-mise/commit/1eb7f1db101af7c46a3418979afb9606f5d6ca85)) - Mihir Rabade
- merge pull request #69 from MRDGH2821/automation/mise-tool-updates - ([3f6b879](https://github.com/MRDGH2821/copier-mr-mise/commit/3f6b879537094d4e4104c80652d3ce26a0218611)) - Mihir Rabade
- ignore Zensical site/ build output - ([cdffba1](https://github.com/MRDGH2821/copier-mr-mise/commit/cdffba160cf783d97f0f564644ddea38641ab866)) - MRDGH2821
- initialise zensical config - ([3a03fd5](https://github.com/MRDGH2821/copier-mr-mise/commit/3a03fd51f8ace786ede959991fc070711b39dd8f)) - MRDGH2821
- update zensical template config - ([c70074f](https://github.com/MRDGH2821/copier-mr-mise/commit/c70074fd7c39956d025d317e4c270b1b8f50d367)) - MRDGH2821
- update capa capabilities lockfile - ([6a5342d](https://github.com/MRDGH2821/copier-mr-mise/commit/6a5342d01fab65717990f3ec92915b38a37366cf)) - MRDGH2821
- merge pull request #78 from MRDGH2821/MRDGH2821/docs/issue-74-explanation-pages - ([dce38b7](https://github.com/MRDGH2821/copier-mr-mise/commit/dce38b7e1edb5dd071026de1dd7a758e8a6407a2)) - Mihir Rabade
- merge pull request #79 from MRDGH2821/MRDGH2821/docs/issue-72-ci-guide - ([f6dfef0](https://github.com/MRDGH2821/copier-mr-mise/commit/f6dfef06d4816dac84b2fdeb49619729560bb8f5)) - Mihir Rabade
- merge pull request #80 from MRDGH2821/MRDGH2821/docs/issue-75-tutorials-and-readme - ([5f87b86](https://github.com/MRDGH2821/copier-mr-mise/commit/5f87b8681603bf2ff93e23ccbfdc8af10d2b8f1b)) - Mihir Rabade
- merge pull request #81 from MRDGH2821/MRDGH2821/docs/issue-73-hk-megalinter-guide - ([534980d](https://github.com/MRDGH2821/copier-mr-mise/commit/534980d0f68c234765bf25378ed5e67da115e9dc)) - Mihir Rabade
- merge pull request #82 from MRDGH2821/MRDGH2821/docs/issue-76-capa-ai-guide - ([f3cfd36](https://github.com/MRDGH2821/copier-mr-mise/commit/f3cfd3644a415e697bf00d6835e0cce59842ea99)) - Mihir Rabade
- merge pull request #83 from MRDGH2821/MRDGH2821/docs/issue-77-reference-overhaul - ([4b2c4f4](https://github.com/MRDGH2821/copier-mr-mise/commit/4b2c4f400b5b9806881475bc740b02bce37b247d)) - Mihir Rabade
- merge pull request #84 from MRDGH2821/MRDGH2821/feat/zensical-docs - ([0af458c](https://github.com/MRDGH2821/copier-mr-mise/commit/0af458ce191b7ff95ad3e1591bb9677f1d59b98e)) - Mihir Rabade

### Refactoring

- use builtins - ([8f0bf0f](https://github.com/MRDGH2821/copier-mr-mise/commit/8f0bf0f32818062bff5fd401cf34dcf1f0e8ba82)) - MRDGH2821
- move toml-sort exclusions into dedicated hooks - ([7115d7b](https://github.com/MRDGH2821/copier-mr-mise/commit/7115d7b0c898f6a71bf8e044c2247f7641812fe2)) - MRDGH2821
- merge def into the parent table - ([182a63e](https://github.com/MRDGH2821/copier-mr-mise/commit/182a63e27a7b17a9447b7e62915f00c2a44f98e3)) - MRDGH2821
- use yaml capa config - ([22931c5](https://github.com/MRDGH2821/copier-mr-mise/commit/22931c51147f82aeab41c720dcc551be5b1b7ebf)) - MRDGH2821
- de-templatify cliff.toml - ([55bf537](https://github.com/MRDGH2821/copier-mr-mise/commit/55bf537554cb8fec78c950ed4be09afff3c2eeaa)) - MRDGH2821

### Build

- **(mise)** update tool versions - ([bbf15d4](https://github.com/MRDGH2821/copier-mr-mise/commit/bbf15d401da48588f8b6c0ee3b8cea01c173d5e6)) - github-actions[bot]
- **(mise)** update tools - ([57476ca](https://github.com/MRDGH2821/copier-mr-mise/commit/57476ca1a5db6d435ad86d6269d46119b7c7a337)) - MRDGH2821

### Ci

- **(copier)** add Zensical docs publishing workflows - ([d55334f](https://github.com/MRDGH2821/copier-mr-mise/commit/d55334f3205158183547224746e9bfe62249f861)) - MRDGH2821
- **(copier)** build Docs with mise instead of pip - ([5d82404](https://github.com/MRDGH2821/copier-mr-mise/commit/5d824048cd7a3bac68f08809efeae2ba7d2b89db)) - MRDGH2821
- update refs - ([4054162](https://github.com/MRDGH2821/copier-mr-mise/commit/40541625b76553bc044337f04608108644522899)) - MRDGH2821
- pin refs - ([cf82198](https://github.com/MRDGH2821/copier-mr-mise/commit/cf8219887b11d3b908d79fb0508b0c55837f17a0)) - MRDGH2821
- use mise directly - ([e77b8b8](https://github.com/MRDGH2821/copier-mr-mise/commit/e77b8b8dc4b93644ee03ad3fdca33a147b65b8e2)) - MRDGH2821

---

## [0.34.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.33.0..v0.34.0) - 2026-12-07

### Bug Fixes

- **(copier)** update exclusions and tests for split configs - ([42301e7](https://github.com/MRDGH2821/copier-mr-mise/commit/42301e79fcda707ac8f666f2022d7f7557adc399)) - MRDGH2821
- **(mise)** drop template-only source path from ai config - ([d459ad7](https://github.com/MRDGH2821/copier-mr-mise/commit/d459ad73ee25d45459b9e8078f1499fd86f135a1)) - MRDGH2821
- correct TOML syntax in template capa config - ([1c16334](https://github.com/MRDGH2821/copier-mr-mise/commit/1c163340313075a55f209ace39ab068e5e5e7e91)) - MRDGH2821

### Documentation

- update capa and mise config paths - ([a54e2bd](https://github.com/MRDGH2821/copier-mr-mise/commit/a54e2bd1e2d7447fd2dd7a92d306a28e96fcb0e0)) - MRDGH2821

### Features

- **(cocogitto)** sync plugin manifest version on bump - ([14a66b4](https://github.com/MRDGH2821/copier-mr-mise/commit/14a66b496b7f5bcbb792c3210d0369a4f8092c15)) - MRDGH2821
- extract tag-message into copier-mr-mise agent plugin - ([ce91ddf](https://github.com/MRDGH2821/copier-mr-mise/commit/ce91ddf04c0b70f334500112f1401a443da7acf8)) - MRDGH2821
- add prepare-release skill to copier-mr-mise plugin - ([ad6dbbb](https://github.com/MRDGH2821/copier-mr-mise/commit/ad6dbbb7c09b67bf59049739f56fc566bdd931f0)) - MRDGH2821
- add prepare-pre-release skill to copier-mr-mise plugin - ([d3ec2ca](https://github.com/MRDGH2821/copier-mr-mise/commit/d3ec2caeb9cbb48b72be33f0cd0f76f449b5f762)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update word lists - ([909ee6e](https://github.com/MRDGH2821/copier-mr-mise/commit/909ee6ecf69e756a3f26e76a82d1dc24188989e4)) - MRDGH2821
- **(hk)** ignore manifest toml files - ([31c5025](https://github.com/MRDGH2821/copier-mr-mise/commit/31c50256ee2ec556a2853b4ce2b1734c039d462e)) - MRDGH2821
- **(jscpd)** ignore duplicated SemVer check in bump-plugin - ([d2113a3](https://github.com/MRDGH2821/copier-mr-mise/commit/d2113a38f306682cf2794571f99488cfe0fa09be)) - MRDGH2821
- **(zed)** update diff task config paths - ([17dbe84](https://github.com/MRDGH2821/copier-mr-mise/commit/17dbe843773ba172c13896f0bd4f583937085ee8)) - MRDGH2821
- merge pull request #61 from MRDGH2821/chore/release - ([0a69a66](https://github.com/MRDGH2821/copier-mr-mise/commit/0a69a661e6aa15e513a96fe258956516353161da)) - Mihir Rabade
- merge pull request #62 from MRDGH2821/automation/mise-tool-updates - ([d1bc60c](https://github.com/MRDGH2821/copier-mr-mise/commit/d1bc60c9094fefbc3ccedbffe85b51bfdad70133)) - Mihir Rabade
- update lock file - ([5d4a6b2](https://github.com/MRDGH2821/copier-mr-mise/commit/5d4a6b29b4fec3fdf58190bbbbdecb124b205035)) - MRDGH2821
- rename folder - ([926fc5b](https://github.com/MRDGH2821/copier-mr-mise/commit/926fc5bb3e67fbbe2367884a8443893e841f56bc)) - MRDGH2821
- disable strict checking - ([fcfc387](https://github.com/MRDGH2821/copier-mr-mise/commit/fcfc3875ccda785524d8f106e24f10fd708cd6ea)) - MRDGH2821
- add mise conf.d and capa schemas to tombi - ([39d1df6](https://github.com/MRDGH2821/copier-mr-mise/commit/39d1df6af4543ff9893beed30055310cd0f8f9e3)) - MRDGH2821
- register local prepare-release skill in capa config - ([bc72489](https://github.com/MRDGH2821/copier-mr-mise/commit/bc724894a58a7322a4f003815060fc1c82973b63)) - MRDGH2821
- register local prepare-pre-release skill in capa config - ([d88a300](https://github.com/MRDGH2821/copier-mr-mise/commit/d88a300bbac268e59631e0a426c5095fe89fcf70)) - MRDGH2821
- merge MRDGH2821/feat/agent-plugin into MRDGH2821/feat/prepare-release - ([04d39d5](https://github.com/MRDGH2821/copier-mr-mise/commit/04d39d5e053fe0c02630062b7360ae6835108aa1)) - MRDGH2821
- remove prepare-pre-release from local capa config - ([6b9346c](https://github.com/MRDGH2821/copier-mr-mise/commit/6b9346cdbef7668cecb8c73c1b634233cb51492b)) - MRDGH2821
- merge pull request #66 from MRDGH2821/MRDGH2821/feat/prepare-release - ([4869b04](https://github.com/MRDGH2821/copier-mr-mise/commit/4869b041a323a94ee106dc44a4869195ada409d0)) - Mihir Rabade

### Refactoring

- **(mise)** split capabilities config into dedicated file - ([2538174](https://github.com/MRDGH2821/copier-mr-mise/commit/2538174775fea98dee86cd122496ed8af5254326)) - MRDGH2821
- **(mise)** split config - ([18f9cbc](https://github.com/MRDGH2821/copier-mr-mise/commit/18f9cbc46bc45bf60969323722641570eff1d610)) - MRDGH2821
- **(mise)** support split conf.d files in template sync - ([7e8206c](https://github.com/MRDGH2821/copier-mr-mise/commit/7e8206ce7881ffb4ac276e666b5c81e61e22f8b0)) - MRDGH2821
- migrate to .config/capa/config.toml - ([8f79165](https://github.com/MRDGH2821/copier-mr-mise/commit/8f79165410098f0968262c68357421d7363e3c82)) - MRDGH2821
- migrate to .config/capa/config.toml.jinja - ([75c286e](https://github.com/MRDGH2821/copier-mr-mise/commit/75c286e2a50f88a3ee98cae4ccc54f06bcc50ec8)) - MRDGH2821
- use copier-mr-mise agent plugin for tag-message - ([119f94b](https://github.com/MRDGH2821/copier-mr-mise/commit/119f94b547468795209461e7d22072d20f99affb)) - MRDGH2821
- consolidate prepare-pre-release into prepare-release - ([1c4c673](https://github.com/MRDGH2821/copier-mr-mise/commit/1c4c67339d6dd39ec10acb9a67913b419b3db021)) - MRDGH2821

### Style

- **(hk)** rearrange spaces - ([9a658be](https://github.com/MRDGH2821/copier-mr-mise/commit/9a658be6331825294028c964909d7804eb1c1000)) - MRDGH2821

### Build

- **(mise)** update tool versions - ([f0c5d4f](https://github.com/MRDGH2821/copier-mr-mise/commit/f0c5d4fb22874acefc0948c79521912a75caadbf)) - github-actions[bot]
- **(mise)** update tools - ([f8b1727](https://github.com/MRDGH2821/copier-mr-mise/commit/f8b172703c3f80528edf98651f1dd77fdbc846a2)) - MRDGH2821
- **(mise)** sync template conf.d tool pins - ([87b7fa4](https://github.com/MRDGH2821/copier-mr-mise/commit/87b7fa4d76c4522c29bfe5a44b2ef6b7fa893490)) - MRDGH2821
- **(mise)** update tool versions - ([4e20e66](https://github.com/MRDGH2821/copier-mr-mise/commit/4e20e664d7209465b5ff5b04f4530518a6f2af3b)) - MRDGH2821

### Ci

- **(github)** include split mise configs in tool updates - ([dbc69a1](https://github.com/MRDGH2821/copier-mr-mise/commit/dbc69a18731ec70f686d7f6e0eafca49762819f0)) - MRDGH2821

---

## [0.33.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.32.0..v0.33.0) - 2026-12-04

### Bug Fixes

- **(copier)** remove starter Typst file from template - ([0f025d6](https://github.com/MRDGH2821/copier-mr-mise/commit/0f025d677896e7cabcdc0eadb1294da678a1e95c)) - MRDGH2821
- **(copier)** remove starter Typst file from template - ([22b7a19](https://github.com/MRDGH2821/copier-mr-mise/commit/22b7a195952d43879b748500ca11db45814f411a)) - MRDGH2821
- **(hk)** exclude tombi.toml from sorting - ([527fc4f](https://github.com/MRDGH2821/copier-mr-mise/commit/527fc4f68354cc95ac3d826b30b2b316ba4e61fe)) - MRDGH2821
- **(hk)** exclude manifests from sorting - ([22afc5d](https://github.com/MRDGH2821/copier-mr-mise/commit/22afc5d47f9c361f374344b84467c04e9a0fe72a)) - MRDGH2821
- **(megalinter)** allow lychee to access github env var in ci - ([c909513](https://github.com/MRDGH2821/copier-mr-mise/commit/c9095130a04da59399c3e22a3349fb9f655d05fc)) - MRDGH2821
- **(megalinter)** remove redundant config from template - ([79d8175](https://github.com/MRDGH2821/copier-mr-mise/commit/79d8175a3339113df375f0d347c8d795f06f413d)) - MRDGH2821
- add template file diff script - ([f166ba2](https://github.com/MRDGH2821/copier-mr-mise/commit/f166ba2b36617d0bb49b99e9ccd0e582cff67f79)) - MRDGH2821

### Features

- **(copier)** add Typst template option - ([95bf52b](https://github.com/MRDGH2821/copier-mr-mise/commit/95bf52b3fb5d29344bcc20e2a686fc7be7daccf0)) - MRDGH2821
- **(copier)** add Typst template option - ([ec94c8a](https://github.com/MRDGH2821/copier-mr-mise/commit/ec94c8a59c598357d1466a27a2ad6dc63ed9d0e2)) - MRDGH2821
- **(mise)** sync Bun engine versions - ([4306d54](https://github.com/MRDGH2821/copier-mr-mise/commit/4306d54751538425a3a53432e9d2a330986ceeb4)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #55 from MRDGH2821/MRDGH2821/release/v0.32.0 - ([8b32d26](https://github.com/MRDGH2821/copier-mr-mise/commit/8b32d26407b766b741795a05175fdb74befc62c6)) - Mihir Rabade
- merge pull request #56 from MRDGH2821/automation/mise-tool-updates - ([35fd9ad](https://github.com/MRDGH2821/copier-mr-mise/commit/35fd9adf941120691d7d437785e9a03e146cf683)) - Mihir Rabade
- remove unwanted deps & scripts - ([4d513c1](https://github.com/MRDGH2821/copier-mr-mise/commit/4d513c18aec7fd27c40a387e0f1e8b3b577bc960)) - MRDGH2821
- merge pull request #57 from MRDGH2821/MRDGH2821/feat/sync-bun-version - ([c67e174](https://github.com/MRDGH2821/copier-mr-mise/commit/c67e17480a80840c24bf25833cb32197c5a7517d)) - Mihir Rabade
- disable markdown table formatter - ([0a14112](https://github.com/MRDGH2821/copier-mr-mise/commit/0a1411250939c8174006a919f2a9511ee5ec09a6)) - MRDGH2821
- merge pull request #58 from MRDGH2821/MRDGH2821/feat/add-typst-option - ([e5af455](https://github.com/MRDGH2821/copier-mr-mise/commit/e5af4558bf80c59433b4314578e14666e876ead4)) - Mihir Rabade
- disable markdown table formatter - ([35538f1](https://github.com/MRDGH2821/copier-mr-mise/commit/35538f167f9b883c22b2c61e6efd2aea15b20524)) - MRDGH2821
- merge pull request #60 from MRDGH2821/MRDGH2821/feat/add-typst-option - ([3c13aa3](https://github.com/MRDGH2821/copier-mr-mise/commit/3c13aa32c56eb88c38648545e10326b0030d03d4)) - Mihir Rabade

### Build

- **(mise)** update tool versions - ([7fd76ed](https://github.com/MRDGH2821/copier-mr-mise/commit/7fd76ed44ed4412fe25cc269a30f4ee7078fcc89)) - github-actions[bot]
- **(mise)** add Bun type definitions - ([eb5167c](https://github.com/MRDGH2821/copier-mr-mise/commit/eb5167ce7014aadd5b8f85cccac2917d15307889)) - MRDGH2821
- **(mise)** update version & locks - ([9ee54c2](https://github.com/MRDGH2821/copier-mr-mise/commit/9ee54c282462d705d10cefbde798b5b911b37b87)) - MRDGH2821
- **(mise)** update version & locks - ([04052fa](https://github.com/MRDGH2821/copier-mr-mise/commit/04052fa0ce610dd547bcb03692d3735817a1b0c4)) - MRDGH2821
- remove lock file - ([da8a14e](https://github.com/MRDGH2821/copier-mr-mise/commit/da8a14e424ba25200a873631863dbfa118cfbbd8)) - MRDGH2821

---

## [0.32.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.31.1..v0.32.0) - 2026-12-03

### Bug Fixes

- **(copier)** avoid project hooks in update preview - ([9c80830](https://github.com/MRDGH2821/copier-mr-mise/commit/9c8083082526f967ddf43a262325f929aa83c585)) - MRDGH2821
- **(copier)** avoid project hooks in update preview - ([44b67e4](https://github.com/MRDGH2821/copier-mr-mise/commit/44b67e49c492570317b2116963bf25ab72048d4a)) - MRDGH2821
- **(github)** fetch full history for commit checks - ([3b03368](https://github.com/MRDGH2821/copier-mr-mise/commit/3b03368ed4e713367c2625740f311baf3d0eaf12)) - MRDGH2821
- **(github)** publish releases after merge - ([2053309](https://github.com/MRDGH2821/copier-mr-mise/commit/2053309426cf43ddfd6a19ad8a4c0b4649592598)) - MRDGH2821
- **(mise)** add uv deps - ([643c296](https://github.com/MRDGH2821/copier-mr-mise/commit/643c2968560bdec996a50870dbda8f707d5b7c91)) - MRDGH2821

### Documentation

- add release workflow research - ([2244976](https://github.com/MRDGH2821/copier-mr-mise/commit/2244976f365c4a11aca6a8445a16d0027e6e44ab)) - MRDGH2821

### Features

- **(mise)** synchronize template-only tool pins - ([35091a9](https://github.com/MRDGH2821/copier-mr-mise/commit/35091a9135d3adfbe6c5760a1ade87addca2ed10)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #46 from MRDGH2821/MRDGH2821/fix/jinja-whitespace - ([97f23bd](https://github.com/MRDGH2821/copier-mr-mise/commit/97f23bda5b566dc4055f43ba9b647435e7721e5d)) - Mihir Rabade
- merge pull request #49 from MRDGH2821/MRDGH2821/copier-workflow-investigation - ([4389318](https://github.com/MRDGH2821/copier-mr-mise/commit/4389318430c4967bc76f371590200fc83a620843)) - Mihir Rabade
- merge pull request #48 from MRDGH2821/MRDGH2821/fix/mise-uv-deps - ([ee40263](https://github.com/MRDGH2821/copier-mr-mise/commit/ee402635304f18d6bc00e89bd5c7e5c1e079a06f)) - Mihir Rabade
- merge pull request #50 from MRDGH2821/MRDGH2821/feat/sync-template-tool-pins - ([3531437](https://github.com/MRDGH2821/copier-mr-mise/commit/3531437087b83b78f05b916d517ee19866d32f30)) - Mihir Rabade
- merge pull request #53 from MRDGH2821/MRDGH2821/docs/release-workflows-research - ([3dae16f](https://github.com/MRDGH2821/copier-mr-mise/commit/3dae16fc151ee89b7bd67619ee0e11c833709835)) - Mihir Rabade

### Tests

- **(copier)** verify uv dependency updates - ([f6104b3](https://github.com/MRDGH2821/copier-mr-mise/commit/f6104b3538d31fc734724ffa0dccdf0b3a7ea21f)) - MRDGH2821

### Build

- **(mise)** pin tools - ([c98e70c](https://github.com/MRDGH2821/copier-mr-mise/commit/c98e70c7dd2f15a631867f0eb3db2c70d1708140)) - MRDGH2821
- **(mise)** update pins - ([5cdb070](https://github.com/MRDGH2821/copier-mr-mise/commit/5cdb070114a9eec8350be28fb7d201cf9c9f4ab8)) - MRDGH2821

---

## [0.31.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.31.0..v0.31.1) - 2026-12-03

### Bug Fixes

- **(copier)** trim template block whitespace - ([b2537ad](https://github.com/MRDGH2821/copier-mr-mise/commit/b2537ade29cf228af91778d9a05a6bcf7e8bcb60)) - MRDGH2821
- ensure jinja template is rendered - ([5f50e3e](https://github.com/MRDGH2821/copier-mr-mise/commit/5f50e3e0b92301328406db3be218a4e2aed20f13)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #45 from MRDGH2821/MRDGH2821/release/v0.31.0 - ([0b473eb](https://github.com/MRDGH2821/copier-mr-mise/commit/0b473ebb512c9bb7dc0cc1f6570a119d90685e7d)) - Mihir Rabade
- don't use python by default - ([33fbf6b](https://github.com/MRDGH2821/copier-mr-mise/commit/33fbf6bc14612b96b3db5ca9951d80fe855b652c)) - MRDGH2821

---

## [0.31.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.30.0..v0.31.0) - 2026-12-03

### Bug Fixes

- **(copier)** preserve GitLab workflow shell indentation - ([967ac9f](https://github.com/MRDGH2821/copier-mr-mise/commit/967ac9f49abb29481a01e71dc511ab7286f348f9)) - MRDGH2821
- **(github)** attach all pkl package assets to releases - ([5d06ccc](https://github.com/MRDGH2821/copier-mr-mise/commit/5d06cccbbc15cf87f9f0a7e80665d004b1d9e230)) - MRDGH2821
- **(github)** satisfy shellcheck and zizmor in release workflow - ([322a4bc](https://github.com/MRDGH2821/copier-mr-mise/commit/322a4bc453ed9f6c8eccd03e3113d308b3cf4bef)) - MRDGH2821
- **(hk)** run the newline fixer last - ([41c4b7d](https://github.com/MRDGH2821/copier-mr-mise/commit/41c4b7d60e6cab0354245e136006c5a130748a38)) - MRDGH2821
- **(hk)** check agent instruction files - ([365b0d5](https://github.com/MRDGH2821/copier-mr-mise/commit/365b0d5b29bf0e7c8dc716d6aaeaa78809e1186d)) - MRDGH2821
- **(hk)** bump the template hook package version - ([86ddbdd](https://github.com/MRDGH2821/copier-mr-mise/commit/86ddbdd3d42f6fcbdeebe0c27dbcb9f7b5ed1153)) - MRDGH2821
- **(megalinter)** skip osv-scanner false positive on pkl deps.json - ([008d6a6](https://github.com/MRDGH2821/copier-mr-mise/commit/008d6a6bdf0196497152779022894a809aa74441)) - MRDGH2821
- **(megalinter)** exclude pkl deps.json via osv-scanner argument - ([3d313af](https://github.com/MRDGH2821/copier-mr-mise/commit/3d313af57cb27c49b9e292ceb95031378e55e5e9)) - MRDGH2821
- **(megalinter)** exclude package dir from osv-scanner - ([8a35855](https://github.com/MRDGH2821/copier-mr-mise/commit/8a35855ae616ab5e7809eb81511d430012f38fa0)) - MRDGH2821
- **(megalinter)** name the fix-PR base branch on PR events - ([31079e3](https://github.com/MRDGH2821/copier-mr-mise/commit/31079e3023c8e75f4b7b402330929af6cb5a4547)) - MRDGH2821
- **(zed)** use the template diff package script - ([95c6bdb](https://github.com/MRDGH2821/copier-mr-mise/commit/95c6bdb12630b4ec8e421d568fa0c483c4a5171c)) - MRDGH2821

### Documentation

- fix AGENTS.md table separator widths - ([1686899](https://github.com/MRDGH2821/copier-mr-mise/commit/168689970a9855cd06bea34920a0ae1d737f6b30)) - MRDGH2821

### Features

- **(copier)** make Python and Ruff optional - ([3235ac1](https://github.com/MRDGH2821/copier-mr-mise/commit/3235ac1a9b303193f0d3057c44b74a2ba6651187)) - MRDGH2821
- **(copier)** add optional Rust tooling and Cargo checks - ([5f61d0d](https://github.com/MRDGH2821/copier-mr-mise/commit/5f61d0d4b7dbc3b38b21a7bdb32692b3b5c6e8ef)) - MRDGH2821
- **(copier)** scaffold language manifests and bump their versions - ([ab329f5](https://github.com/MRDGH2821/copier-mr-mise/commit/ab329f5d49f143103bd51d65eae8a47a52eee896)) - MRDGH2821
- **(hk)** use embedded hk modules in custom hooks - ([7ffe3eb](https://github.com/MRDGH2821/copier-mr-mise/commit/7ffe3eb95c66fef6cf85f1c3a0a2dad7d31f1932)) - MRDGH2821
- **(hk)** add ryl format - ([29c164b](https://github.com/MRDGH2821/copier-mr-mise/commit/29c164bf66d4cfdc43c6c40541d1f0c157f51cba)) - MRDGH2821
- **(hk)** add Bun type checking and test hooks - ([dbb5f3b](https://github.com/MRDGH2821/copier-mr-mise/commit/dbb5f3b2daabf4400e96e4f7b91b393083434f27)) - MRDGH2821
- **(zed)** compare the active file with its template - ([ec28054](https://github.com/MRDGH2821/copier-mr-mise/commit/ec280547bd7e616753dc303932659fff6acc662a)) - MRDGH2821
- replace repo name with project name - ([99e8098](https://github.com/MRDGH2821/copier-mr-mise/commit/99e8098ae09bdc7441bf8c76cdf90f619464cb44)) - MRDGH2821
- add bunfig schema - ([4e953d7](https://github.com/MRDGH2821/copier-mr-mise/commit/4e953d76de9b89182074100bf538eef18934f158)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** add nosec to dictionary - ([0aab244](https://github.com/MRDGH2821/copier-mr-mise/commit/0aab2440d4d08176c407ab4e6178957fc924b1da)) - MRDGH2821
- **(cspell)** update words - ([7bff3a8](https://github.com/MRDGH2821/copier-mr-mise/commit/7bff3a819cff5b1b5e2322c2d2ba74a2d96ddd6f)) - MRDGH2821
- **(cspell)** update words - ([9913d0c](https://github.com/MRDGH2821/copier-mr-mise/commit/9913d0c106e4d079ee70205948d8b5b815d2fdec)) - MRDGH2821
- **(hk)** add more linters - ([a96f27e](https://github.com/MRDGH2821/copier-mr-mise/commit/a96f27e2d9a69319ead4a98ba7bb3b69fb611a13)) - MRDGH2821
- merge pull request #35 from MRDGH2821/MRDGH2821/feat/mr-hk-hooks-package - ([7ee4bcf](https://github.com/MRDGH2821/copier-mr-mise/commit/7ee4bcf06216a84e429793f4a944b2fea97b285f)) - Mihir Rabade
- merge pull request #38 from MRDGH2821/megalinter/fix-pkl-release-stack - ([b6ac9f9](https://github.com/MRDGH2821/copier-mr-mise/commit/b6ac9f91a44054ff6a1e1584e29d46d8e04e4615)) - Mihir Rabade
- merge pull request #41 from MRDGH2821/automation/mise-tool-updates - ([e3f22b1](https://github.com/MRDGH2821/copier-mr-mise/commit/e3f22b13f4136a38f863860e9ce57d296f3e90ea)) - Mihir Rabade
- install instructions - ([9eb2ec5](https://github.com/MRDGH2821/copier-mr-mise/commit/9eb2ec56be6ea1664c0b39583a26b6d84af3c86e)) - MRDGH2821
- sync with root - ([436d69f](https://github.com/MRDGH2821/copier-mr-mise/commit/436d69f3ffb2a31a8c25c5565185f688f98598ab)) - MRDGH2821
- remove dependencies field - ([6adc3dc](https://github.com/MRDGH2821/copier-mr-mise/commit/6adc3dcb85ef45e8b2516d3a1a77de743a246766)) - MRDGH2821
- remove rust code - ([f7bbff2](https://github.com/MRDGH2821/copier-mr-mise/commit/f7bbff22a293cceb62537b8760030b02512a31d5)) - MRDGH2821
- merge pull request #42 from MRDGH2821/MRDGH2821/feat/language-version-manifests - ([829312a](https://github.com/MRDGH2821/copier-mr-mise/commit/829312a0acf902057a2f14c29d97cb77e5024473)) - Mihir Rabade

### Refactoring

- **(copier)** consolidate repository scripts in TypeScript - ([99fb267](https://github.com/MRDGH2821/copier-mr-mise/commit/99fb267bfff5086dd4f9e29f031a52d9b2847a9a)) - MRDGH2821
- **(hk)** group lint steps by purpose - ([ca13028](https://github.com/MRDGH2821/copier-mr-mise/commit/ca13028204f903376c8229c8673b0536f5ae3292)) - MRDGH2821

### Style

- **(hk)** satisfy bandit and flake8 in gen_builtins - ([f189a89](https://github.com/MRDGH2821/copier-mr-mise/commit/f189a89fb2df7e7bc760957223c9b4e6a5fc8af4)) - MRDGH2821

### Tests

- **(mise)** set the Bun test directory - ([0f588f6](https://github.com/MRDGH2821/copier-mr-mise/commit/0f588f65e0a5f4f8ca28a7c14368ef4d91a47ae3)) - MRDGH2821

### Build

- **(mise)** update tool versions - ([1aa9a7a](https://github.com/MRDGH2821/copier-mr-mise/commit/1aa9a7a6016d2e05527d20470e987757f34d95db)) - github-actions[bot]
- **(mise)** expose repository Bun scripts as tasks - ([5b6c5fb](https://github.com/MRDGH2821/copier-mr-mise/commit/5b6c5fbc0f9a4fa1c13a30fa898093321499f43b)) - MRDGH2821
- **(mise)** pin ruff - ([78219ca](https://github.com/MRDGH2821/copier-mr-mise/commit/78219ca438b9b0460d96198e991e973dd5ed0320)) - MRDGH2821
- **(mise)** update versions & locks - ([96b4efa](https://github.com/MRDGH2821/copier-mr-mise/commit/96b4efae7130a866b15a31b8b5a25e6ec4d74918)) - MRDGH2821
- update lockfiles - ([3ecef83](https://github.com/MRDGH2821/copier-mr-mise/commit/3ecef83579ee003227aff5730e4b69856208da9a)) - MRDGH2821

### Ci

- **(github)** use changelog section as release note - ([29d0ca7](https://github.com/MRDGH2821/copier-mr-mise/commit/29d0ca786a79e7a9e84ddfb1109d704a353322e4)) - MRDGH2821
- **(github)** use the mise task to sync template pins - ([ec3a4a4](https://github.com/MRDGH2821/copier-mr-mise/commit/ec3a4a4aa6c9a28c200be36edc20ab5f851ef2c5)) - MRDGH2821

---

## [0.30.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.29.0..v0.30.0) - 2026-11-29

### Bug Fixes

- **(hk)** match cspell supported config files in cspell-sort - ([57afd68](https://github.com/MRDGH2821/copier-mr-mise/commit/57afd68c7bc8d8c7a3c964e740efeb9b894634eb)) - MRDGH2821

### Features

- **(hk)** use builtins - ([c9c58a2](https://github.com/MRDGH2821/copier-mr-mise/commit/c9c58a2dc53f71f651d10985036e1fbad4ea8d45)) - MRDGH2821
- **(hk)** add mr-hk-hooks pkl package with step tests - ([ef6be8d](https://github.com/MRDGH2821/copier-mr-mise/commit/ef6be8d637e0e30453abe245fb2c9d65c97cb476)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #32 from MRDGH2821/MRDGH2821/feat/template-tooling-attribution - ([1232b16](https://github.com/MRDGH2821/copier-mr-mise/commit/1232b16d6b1f5e309c12304c0888ec722d0dc2ca)) - Mihir Rabade
- merge pull request #33 from MRDGH2821/automation/mise-tool-updates - ([2a9d0bd](https://github.com/MRDGH2821/copier-mr-mise/commit/2a9d0bd9993afb232bbde2ded59dc983506f0c18)) - Mihir Rabade
- add cspell schema url - ([55aa354](https://github.com/MRDGH2821/copier-mr-mise/commit/55aa35432da8683c0c78dc10b783d727277854ca)) - MRDGH2821

### Refactoring

- **(hk)** consume mr-hk-hooks package in configs - ([7eafd51](https://github.com/MRDGH2821/copier-mr-mise/commit/7eafd513d1f06a3af1190a2b95283b73b3d1239f)) - MRDGH2821
- **(hk)** compress sort step globs with alternates - ([0cb5054](https://github.com/MRDGH2821/copier-mr-mise/commit/0cb5054164671aaa0d30e7898a30decaf721369a)) - MRDGH2821

### Build

- **(mise)** update tool versions - ([f2155b5](https://github.com/MRDGH2821/copier-mr-mise/commit/f2155b578c5c518cd454c42f7d576b1ade72bca5)) - github-actions[bot]
- **(mise)** update tool versions - ([5bb36e8](https://github.com/MRDGH2821/copier-mr-mise/commit/5bb36e85e5a20c861e3718c55e5d06bd64a6ae2a)) - MRDGH2821
- **(mise)** update versions - ([f05db46](https://github.com/MRDGH2821/copier-mr-mise/commit/f05db46ba3aaad0ad22e067af0189b2184b39016)) - MRDGH2821

### Ci

- **(github)** build and attach mr-hk-hooks zip on tag push - ([5572291](https://github.com/MRDGH2821/copier-mr-mise/commit/5572291c7b3f27c718f90c1875cc42fb8f3b28c6)) - MRDGH2821
- update actions - ([5a8bfe6](https://github.com/MRDGH2821/copier-mr-mise/commit/5a8bfe607970b039c45623b32e702960242cc08b)) - MRDGH2821

---

## [0.29.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.28.0..v0.29.0) - 2026-11-23

### Bug Fixes

- **(github)** correct shellcheck assignment - ([7205100](https://github.com/MRDGH2821/copier-mr-mise/commit/72051006eea4b8c5ff1b15d3667b6fa44d988706)) - MRDGH2821
- **(megalinter)** ignore Reddit www links - ([eb9c0b2](https://github.com/MRDGH2821/copier-mr-mise/commit/eb9c0b2cc798faac67780499f93a4f7e4403685c)) - MRDGH2821
- remove comma - ([17367c0](https://github.com/MRDGH2821/copier-mr-mise/commit/17367c0261de44c83277600de7b45fa2be4013ed)) - MRDGH2821
- ensure capa server is started - ([f44d209](https://github.com/MRDGH2821/copier-mr-mise/commit/f44d20927b0d4f58649bbd0318b79b6101bf5c65)) - MRDGH2821

### Documentation

- **(copier)** extend AI attribution guidance - ([d5feaf9](https://github.com/MRDGH2821/copier-mr-mise/commit/d5feaf934351709a382f4046e1fb3a4697dec10e)) - MRDGH2821
- **(copier)** rename AI attribution rule - ([85cd62a](https://github.com/MRDGH2821/copier-mr-mise/commit/85cd62aabbefaf81795e06ca38a55f254a135344)) - MRDGH2821
- **(megalinter)** research container image caching - ([1d753aa](https://github.com/MRDGH2821/copier-mr-mise/commit/1d753aa8e9d9aa8480e513c14d7edffdaa8b17d9)) - MRDGH2821

### Features

- **(copier)** add tag message skill - ([10f61e8](https://github.com/MRDGH2821/copier-mr-mise/commit/10f61e83cb78e1b3d7ec9ef114196e8b08aabd6c)) - MRDGH2821
- **(github)** add template comparison script - ([695f9a0](https://github.com/MRDGH2821/copier-mr-mise/commit/695f9a0181888ba9de794c3c31b6617737def91c)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update words - ([26c4ca6](https://github.com/MRDGH2821/copier-mr-mise/commit/26c4ca636a2cd364123df587ca57a466a588e317)) - MRDGH2821
- merge pull request #31 from MRDGH2821/chore/release - ([7afefbb](https://github.com/MRDGH2821/copier-mr-mise/commit/7afefbb5f67e6fcf2d282dd31aebcbd018a25c1c)) - Mihir Rabade

### Style

- add final newline - ([c3cfbbc](https://github.com/MRDGH2821/copier-mr-mise/commit/c3cfbbcdb877acdc2a95503f114a0b5f09c5fa66)) - MRDGH2821

### Build

- **(mise)** update tools - ([a4cc4e4](https://github.com/MRDGH2821/copier-mr-mise/commit/a4cc4e428db57bda11ed7287b77ca87b23d47c08)) - MRDGH2821

### Ci

- **(megalinter)** update ref - ([eee1376](https://github.com/MRDGH2821/copier-mr-mise/commit/eee13765d8beb6de8dfc4a7123550a001e3769c4)) - MRDGH2821
- update refs - ([e3d5ba5](https://github.com/MRDGH2821/copier-mr-mise/commit/e3d5ba58a193ea19f99a43744e5c614bf330c00a)) - MRDGH2821
- use mise container images - ([87f8b62](https://github.com/MRDGH2821/copier-mr-mise/commit/87f8b628b016a9dcabfd7739bf024a4fa3329499)) - MRDGH2821
- unpin container image - ([e9342bd](https://github.com/MRDGH2821/copier-mr-mise/commit/e9342bd25de54c9f094e1960831005afd2e4bf20)) - MRDGH2821

---

## [0.28.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.27.0..v0.28.0) - 2026-11-17

### Bug Fixes

- **(hk)** move hook to pre-commit & pre-push - ([e0afbf9](https://github.com/MRDGH2821/copier-mr-mise/commit/e0afbf99c3f04258f9480cc702fcd81d42724054)) - MRDGH2821
- ignore kiro agent folder - ([255a0d1](https://github.com/MRDGH2821/copier-mr-mise/commit/255a0d186efc0176f91f194c85c735aa9bba5451)) - MRDGH2821

### Features

- migrate oxfmt settings to bunfig - ([016cdaa](https://github.com/MRDGH2821/copier-mr-mise/commit/016cdaae152b71290448733265091e890c27739e)) - MRDGH2821

### Style

- format files - ([1e6565d](https://github.com/MRDGH2821/copier-mr-mise/commit/1e6565d82294a3851e4d9ca0b0682c23b596a8c5)) - MRDGH2821

### Build

- **(mise)** update versions - ([b50fa40](https://github.com/MRDGH2821/copier-mr-mise/commit/b50fa40b975006520611e56b30acdd0a915d87c7)) - MRDGH2821

### Ci

- update actions - ([a1ef37e](https://github.com/MRDGH2821/copier-mr-mise/commit/a1ef37ec40fcc253a89bd8f7d0b5e0aac8dc8abb)) - MRDGH2821

---

## [0.27.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.26.4..v0.27.0) - 2026-11-14

### Features

- **(hk)** allow no files on keep-sorted - ([0dc7733](https://github.com/MRDGH2821/copier-mr-mise/commit/0dc773382014152a03cc61740c51d37d20c8bdd5)) - MRDGH2821

### Miscellaneous Chores

- sync configs - ([9065b0c](https://github.com/MRDGH2821/copier-mr-mise/commit/9065b0c5a91f6f8a38833076b2a632b72c3b209a)) - MRDGH2821

### Build

- **(mise)** update versions - ([e9f56dc](https://github.com/MRDGH2821/copier-mr-mise/commit/e9f56dc0f69dffe06bd483e9626f1255b9c38428)) - MRDGH2821

---

## [0.26.4](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.26.3..v0.26.4) - 2026-11-12

### Documentation

- **(copier)** simplify shared branch policy - ([1aa703e](https://github.com/MRDGH2821/copier-mr-mise/commit/1aa703efd94df9f1a9f52377c529fe344b432fc7)) - MRDGH2821

---

## [0.26.3](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.26.2..v0.26.3) - 2026-11-11

### Bug Fixes

- clarify Capa MCP availability checks - ([e424a7a](https://github.com/MRDGH2821/copier-mr-mise/commit/e424a7a19c5282b48431defc287c3c448d73a19a)) - MRDGH2821

### Documentation

- clarify Capa MCP tool checks - ([5fad680](https://github.com/MRDGH2821/copier-mr-mise/commit/5fad680a34893a9ba580efb68deac1e034dc0f6f)) - MRDGH2821

### Style

- add final newline - ([fad1968](https://github.com/MRDGH2821/copier-mr-mise/commit/fad1968410c752dd2ddbae5ae069ca2fe85c9706)) - MRDGH2821

---

## [0.26.2](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.26.1..v0.26.2) - 2026-11-11

### Bug Fixes

- sync templates - ([f606591](https://github.com/MRDGH2821/copier-mr-mise/commit/f606591b9cb3c537f6bdf9729db2d754918c0fda)) - MRDGH2821

### Build

- bump versions - ([f60de18](https://github.com/MRDGH2821/copier-mr-mise/commit/f60de18a9d0ca8e5e2029754af2fc0c975bb0404)) - MRDGH2821

### Ci

- update versions - ([6cf5dd4](https://github.com/MRDGH2821/copier-mr-mise/commit/6cf5dd4beae8b5a0afb66c72408a3d8183257f04)) - MRDGH2821

---

## [0.26.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.26.0..v0.26.1) - 2026-11-11

### Bug Fixes

- remove opencode - ([263e8bd](https://github.com/MRDGH2821/copier-mr-mise/commit/263e8bd41321506d8832a0aa978200a242d9b354)) - MRDGH2821

### Documentation

- fix reference - ([f6a84af](https://github.com/MRDGH2821/copier-mr-mise/commit/f6a84af5f7969b3f0f50d7ba45431a39a3515882)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #30 from MRDGH2821/chore/release - ([c7bfe1b](https://github.com/MRDGH2821/copier-mr-mise/commit/c7bfe1b7e40e62506fad3f39dcfea51eb0f627ae)) - Mihir Rabade
- refresh lockfile - ([dfb4914](https://github.com/MRDGH2821/copier-mr-mise/commit/dfb49148333ae158827fedf759fc49a93a2a13ce)) - MRDGH2821

### Refactoring

- **(hk)** put linters in groups - ([8a6f375](https://github.com/MRDGH2821/copier-mr-mise/commit/8a6f3759a540bdd29d32b1434fe75d0e3f8e271c)) - MRDGH2821
- change yamllint to ryl - ([aea8e42](https://github.com/MRDGH2821/copier-mr-mise/commit/aea8e428da6a930a649470171407cb3823240836)) - MRDGH2821

### Build

- **(mise)** update versions - ([a133e21](https://github.com/MRDGH2821/copier-mr-mise/commit/a133e214b2e59cda80b43222b0fdd4a0dc24fc2f)) - MRDGH2821

---

## [0.26.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.25.2..v0.26.0) - 2026-11-11

### Bug Fixes

- remove redundant docs from template - ([5d8e62b](https://github.com/MRDGH2821/copier-mr-mise/commit/5d8e62b1b64138eccd56fc1820a7265540a5569e)) - MRDGH2821

### Documentation

- **(copier)** correct agent instruction placement - ([74ff944](https://github.com/MRDGH2821/copier-mr-mise/commit/74ff944fd7d9be94fada1c894a0ef2e5c16e1017)) - MRDGH2821
- **(copier)** clarify branch rename approval - ([f119afc](https://github.com/MRDGH2821/copier-mr-mise/commit/f119afcf4c0a432e05f4a12e023fc535fb2172a8)) - MRDGH2821
- gate work on installed capabilities - ([cdf0828](https://github.com/MRDGH2821/copier-mr-mise/commit/cdf0828175ac66668f877c5c752220ab7593f511)) - MRDGH2821
- configure engineering skill guidance - ([de240ea](https://github.com/MRDGH2821/copier-mr-mise/commit/de240ea2536d4e5759eb13e889985a6cb480a7f3)) - MRDGH2821
- check branch naming before PR creation - ([5fefeec](https://github.com/MRDGH2821/copier-mr-mise/commit/5fefeeca351cbd2d0ac2bd48b198649cf3f57099)) - MRDGH2821
- refresh plugin compatibility research - ([4bdb039](https://github.com/MRDGH2821/copier-mr-mise/commit/4bdb039962048d46055661f78f8093ce35b05d6a)) - MRDGH2821
- standardize AI log entries - ([ea8029b](https://github.com/MRDGH2821/copier-mr-mise/commit/ea8029ba6c8c84f00bdefa619f141a71830c364f)) - MRDGH2821
- add version bumping guidance - ([530e2f0](https://github.com/MRDGH2821/copier-mr-mise/commit/530e2f00020db07caf297447c762fcb3652863fd)) - MRDGH2821

### Features

- **(copier)** add conditional UI design guidance - ([63faf0f](https://github.com/MRDGH2821/copier-mr-mise/commit/63faf0f1c3c4fb7d6a5df71f5715b1ca2d4361ad)) - MRDGH2821
- **(copier)** conditionally add DESIGN.md linting - ([2105d4b](https://github.com/MRDGH2821/copier-mr-mise/commit/2105d4bddc0ed446ccda11ac9cf07c3f51457995)) - MRDGH2821
- **(hk)** add branch protection hook - ([de7f212](https://github.com/MRDGH2821/copier-mr-mise/commit/de7f2120f5340e6138ae761052ba52cc786b5e75)) - MRDGH2821
- update ai plugins - ([7bfe22d](https://github.com/MRDGH2821/copier-mr-mise/commit/7bfe22de043b405981b518ce117d5d8040bcf0ad)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update words - ([45d2a2f](https://github.com/MRDGH2821/copier-mr-mise/commit/45d2a2f0970758cceda2885396e1a2ab83b1aae0)) - MRDGH2821
- **(cspell)** update words - ([ecc2e65](https://github.com/MRDGH2821/copier-mr-mise/commit/ecc2e65da1b2055fa9401a8821d806b3fba1c998)) - MRDGH2821
- **(hk)** sync with template - ([269a088](https://github.com/MRDGH2821/copier-mr-mise/commit/269a08897273b90714165e6684bbc69d5ffa8ee5)) - MRDGH2821
- **(megalinter)** add post lint formatting - ([f14dffe](https://github.com/MRDGH2821/copier-mr-mise/commit/f14dffe8dab468e6cda90c25835c726a05b55d13)) - MRDGH2821
- update ai setup - ([24a98b7](https://github.com/MRDGH2821/copier-mr-mise/commit/24a98b7a2fcba3b8ae05433067e6f8913cc3fc3b)) - MRDGH2821
- ignore cspell file - ([12f822b](https://github.com/MRDGH2821/copier-mr-mise/commit/12f822bc45069f126f02855d4de144d15c6aa15e)) - MRDGH2821
- add format script - ([00d70cc](https://github.com/MRDGH2821/copier-mr-mise/commit/00d70ccce03776ab5461e620164b4be88e46b6ef)) - MRDGH2821
- ignore reddit links - ([10e0f5f](https://github.com/MRDGH2821/copier-mr-mise/commit/10e0f5faafe34690af29d28711160ccac1a052b5)) - MRDGH2821
- merge pull request #29 from MRDGH2821/dev - ([9216c91](https://github.com/MRDGH2821/copier-mr-mise/commit/9216c915c88f86cb3753d217f74607d76ce977ff)) - Mihir Rabade

### Refactoring

- **(megalinter)** move into .config - ([678f06e](https://github.com/MRDGH2821/copier-mr-mise/commit/678f06ec83aa0fb6d7cdc588f95771562a2190b8)) - MRDGH2821

### Build

- **(mise)** update versions - ([20ba643](https://github.com/MRDGH2821/copier-mr-mise/commit/20ba6439118c729bb68af86b05a68967ccacfb55)) - MRDGH2821

### Ci

- update versions - ([c3e431c](https://github.com/MRDGH2821/copier-mr-mise/commit/c3e431c5795084177ed55eac0243decbe595346e)) - MRDGH2821

---

## [0.25.2](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.25.1..v0.25.2) - 2026-11-08

### Bug Fixes

- add necessary packages - ([c9ab904](https://github.com/MRDGH2821/copier-mr-mise/commit/c9ab904e991bf80aa576c8a3f499898f74ce5f7b)) - MRDGH2821

---

## [0.25.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.25.0..v0.25.1) - 2026-11-07

### Bug Fixes

- **(hk)** ensure oxfmt runs last exclusively - ([7aefaf7](https://github.com/MRDGH2821/copier-mr-mise/commit/7aefaf7a68ac941f5742389edcc4b027731181f2)) - MRDGH2821
- **(mise)** keep postinstall comment in sync and surviving template render - ([b3bef82](https://github.com/MRDGH2821/copier-mr-mise/commit/b3bef82a31129fc003ca48d46ef1ec75b024400d)) - MRDGH2821

### Miscellaneous Chores

- sync template - ([7324c35](https://github.com/MRDGH2821/copier-mr-mise/commit/7324c350a102356b20e7d26efef9669fd7d2d18f)) - MRDGH2821
- remove opencode, add kiro-cli - ([d6a52d7](https://github.com/MRDGH2821/copier-mr-mise/commit/d6a52d7f3a66541a603b9728b2975c3ccabfc342)) - MRDGH2821

### Style

- **(mise)** inline the use_ai guard in tasks.prepare run array - ([2997b6d](https://github.com/MRDGH2821/copier-mr-mise/commit/2997b6d432329261287eafb4ce2ce4e3500ab4df)) - MRDGH2821

### Build

- **(mise)** auto-run capa install via deps and postinstall hook - ([35e9417](https://github.com/MRDGH2821/copier-mr-mise/commit/35e9417bb56ba2bd03b9aaf3f274c54aae06d1b1)) - MRDGH2821
- update versions - ([11b3d4d](https://github.com/MRDGH2821/copier-mr-mise/commit/11b3d4d4f28af53c15d4dd5fa9eb54b5ab829ed0)) - MRDGH2821

---

## [0.25.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.24.1..v0.25.0) - 2026-11-03

### Features

- **(mise)** remove ruff, add python - ([4e5c8da](https://github.com/MRDGH2821/copier-mr-mise/commit/4e5c8da8beb00a492df71e8ae53731fe6752a74d)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update words - ([21b1bf6](https://github.com/MRDGH2821/copier-mr-mise/commit/21b1bf6ea57787dbf7c7294979966536467bd714)) - MRDGH2821
- **(hk)** update versions - ([07d4b84](https://github.com/MRDGH2821/copier-mr-mise/commit/07d4b848792a121b4f79fc125f39ceddcfa8166c)) - MRDGH2821
- consolidate agent ignores - ([f973274](https://github.com/MRDGH2821/copier-mr-mise/commit/f973274738b40748c6a14f00735bc6198020d5b4)) - MRDGH2821
- merge remote-tracking branch 'origin/automation/mise-tool-updates' - ([4cf7c6c](https://github.com/MRDGH2821/copier-mr-mise/commit/4cf7c6cab42cc06e103cd7dd5fa81a2d50fe7799)) - MRDGH2821
- merge pull request #27 from MRDGH2821/automation/mise-tool-updates - ([be912d3](https://github.com/MRDGH2821/copier-mr-mise/commit/be912d3b28b1a14d2832b2b8c202013825d977cb)) - Mihir Rabade

### Build

- **(mise)** use pypi instead of pipx - ([79dbaa1](https://github.com/MRDGH2821/copier-mr-mise/commit/79dbaa15fc36149fd9cc7852f96100245f06ee39)) - MRDGH2821
- **(mise)** update tool versions - ([35eb3ce](https://github.com/MRDGH2821/copier-mr-mise/commit/35eb3ce454f53754a6453e310f0dfe714156a35e)) - github-actions[bot]
- **(mise)** update lockfiles - ([fc33911](https://github.com/MRDGH2821/copier-mr-mise/commit/fc33911df8a9ee3ece0624d7b5227c3acc2f8c59)) - MRDGH2821
- **(mise)** update tool versions - ([caf534f](https://github.com/MRDGH2821/copier-mr-mise/commit/caf534feb020b703112c0e34cdfa2ba0de6ecb67)) - github-actions[bot]
- **(mise)** update tools - ([19f62ac](https://github.com/MRDGH2821/copier-mr-mise/commit/19f62acfa115868a201f0ad4fd1b135164339888)) - MRDGH2821

---

## [0.24.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.24.0..v0.24.1) - 2026-10-29

### Bug Fixes

- **(copier)** clean up old mise artifacts - ([8b79d1b](https://github.com/MRDGH2821/copier-mr-mise/commit/8b79d1b9674a3e4b0e054cdced54370ce13bf7c3)) - MRDGH2821

### Documentation

- **(copier)** document migration overwrite behavior - ([075f244](https://github.com/MRDGH2821/copier-mr-mise/commit/075f244ffa327278573a8e19408d6351a62aba8d)) - MRDGH2821
- fix historical mise links - ([9db0b79](https://github.com/MRDGH2821/copier-mr-mise/commit/9db0b79efa3524f5868f9694f5ccab5e20c5a5b4)) - MRDGH2821

### Miscellaneous Chores

- update lock files - ([96a17c1](https://github.com/MRDGH2821/copier-mr-mise/commit/96a17c1daeb22de4de08c87f6a285f5a5221d15a)) - MRDGH2821
- merge pull request #23 from MRDGH2821/MRDGH2821/test/copier-migration-overwrites - ([578cc33](https://github.com/MRDGH2821/copier-mr-mise/commit/578cc33d79e5227abf5228a232db0f43a5780dbf)) - Mihir Rabade
- merge pull request #24 from MRDGH2821/MRDGH2821/fix/sign-mise-tool-updater-commits - ([36e0b60](https://github.com/MRDGH2821/copier-mr-mise/commit/36e0b605eb115c1a5f46300a502384e4e17592e4)) - Mihir Rabade
- merge pull request #22 from MRDGH2821/automation/mise-tool-updates - ([701da25](https://github.com/MRDGH2821/copier-mr-mise/commit/701da251caeed97a3e9a958cb2ee0ca42bdb3ce9)) - Mihir Rabade

### Style

- format files - ([1aacfa5](https://github.com/MRDGH2821/copier-mr-mise/commit/1aacfa5e120d05ce046ffa8798bfd83104d9cf6a)) - MRDGH2821

### Build

- **(mise)** update tool versions - ([f05c29f](https://github.com/MRDGH2821/copier-mr-mise/commit/f05c29fba2520d443f7aca4b054bf556fe5558c1)) - github-actions[bot]

### Ci

- **(github)** sign automated pull request commits - ([d2bb875](https://github.com/MRDGH2821/copier-mr-mise/commit/d2bb875a7e1d22de0feadfea761a0240165dd9b0)) - MRDGH2821

---

## [0.24.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.23.0..v0.24.0) - 2026-10-29

### Bug Fixes

- **(copier)** preserve legacy configuration on update - ([a4449e7](https://github.com/MRDGH2821/copier-mr-mise/commit/a4449e777ec925808b8cc7ad1e2ef994d3b83b3b)) - MRDGH2821
- **(copier)** run Oxfmt migration with Bun - ([01c2d1f](https://github.com/MRDGH2821/copier-mr-mise/commit/01c2d1f1257eae2f934d311a94ea8984a34ee771)) - MRDGH2821
- **(copier)** invoke migration tools directly through Mise - ([fccf58f](https://github.com/MRDGH2821/copier-mr-mise/commit/fccf58f59180b072021f0decd7482f441aa07e6b)) - MRDGH2821
- **(copier)** preserve converted configs during update - ([da603f2](https://github.com/MRDGH2821/copier-mr-mise/commit/da603f2efd34ff6f5ffc702753a72173e7a425f8)) - MRDGH2821
- **(copier)** read the uploaded Forgejo preview - ([ba96f5a](https://github.com/MRDGH2821/copier-mr-mise/commit/ba96f5ab1247b95898a0a9b570edfaa50ecd99ca)) - MRDGH2821
- **(copier)** preserve mise.toml when the config path moves - ([25bd4e4](https://github.com/MRDGH2821/copier-mr-mise/commit/25bd4e4239156b5120c774d54a19a919ad970ebe)) - MRDGH2821
- **(mise)** sync tool pins from the relocated config - ([89e6042](https://github.com/MRDGH2821/copier-mr-mise/commit/89e60426bb60697f58614f73882f9bb248d18513)) - MRDGH2821
- **(mise)** drop the template-repo watch from generated config - ([931237c](https://github.com/MRDGH2821/copier-mr-mise/commit/931237c28889a563ac49e4337cb3aac94c834f7a)) - MRDGH2821
- ensure oxfmt is formatting files - ([b3f4278](https://github.com/MRDGH2821/copier-mr-mise/commit/b3f42785ce060ecff89e239b0f4b5ce790ce3517)) - MRDGH2821
- use correct file name - ([249ace4](https://github.com/MRDGH2821/copier-mr-mise/commit/249ace4d9b394428dc9d09c56a1668d4626e23d2)) - MRDGH2821

### Documentation

- **(copier)** condense capability guidance - ([4712cdf](https://github.com/MRDGH2821/copier-mr-mise/commit/4712cdf6127a444d828f033985df5cc1ab4546b1)) - MRDGH2821
- **(mise)** point instructions at the relocated config - ([65a362f](https://github.com/MRDGH2821/copier-mr-mise/commit/65a362fe2f2ad63ea62c99950a7d6ff34c802aaf)) - MRDGH2821
- explain mise dependency auto-install - ([5866edb](https://github.com/MRDGH2821/copier-mr-mise/commit/5866edbfc42f6c8ae6995aace2aff0506dfd1690)) - MRDGH2821
- remove agent instruction sections from READMEs - ([c72b5e7](https://github.com/MRDGH2821/copier-mr-mise/commit/c72b5e79f85ebfaa958338bb16841a5075c0db6b)) - MRDGH2821
- prefer source over mutable README context - ([3677b9d](https://github.com/MRDGH2821/copier-mr-mise/commit/3677b9d101961e8d7a6c339bdfb86af2115a20c5)) - MRDGH2821
- add megalinter badge - ([6039aef](https://github.com/MRDGH2821/copier-mr-mise/commit/6039aef4a7b082a67148753d0e9e6fb4b311f1e6)) - MRDGH2821
- document Copier update path behavior - ([8e5192f](https://github.com/MRDGH2821/copier-mr-mise/commit/8e5192f68aa40ecc700001b87cdcb6d72c942fd7)) - MRDGH2821
- define AI artifact storage locations - ([b5b408f](https://github.com/MRDGH2821/copier-mr-mise/commit/b5b408f0713d775426cd34c735c9ee515cb74748)) - MRDGH2821

### Features

- **(copier)** unify AI support behind use_ai - ([4dbcebb](https://github.com/MRDGH2821/copier-mr-mise/commit/4dbcebb1b0bce077503259f7183eb43abbffa9f2)) - MRDGH2821
- use mise deps properties - ([cbcca6a](https://github.com/MRDGH2821/copier-mr-mise/commit/cbcca6a781b1ca44160f4561322e2e99413e42dc)) - MRDGH2821

### Miscellaneous Chores

- **(copier)** merge main while retaining capability optimizations - ([9e396dd](https://github.com/MRDGH2821/copier-mr-mise/commit/9e396dd66cb65ebd89765b5d111991b96dfd3ee5)) - MRDGH2821
- **(copier)** remove redundant task - ([27759cc](https://github.com/MRDGH2821/copier-mr-mise/commit/27759ccb3908537f372892ff4df9f2c647a22c17)) - MRDGH2821
- **(cspell)** update words - ([64903e5](https://github.com/MRDGH2821/copier-mr-mise/commit/64903e5d307ea223e1570d20fc401866fb1ea0dd)) - MRDGH2821
- **(cspell)** stop ignoring the removed apm lock - ([f07490d](https://github.com/MRDGH2821/copier-mr-mise/commit/f07490dc2b03e1fd66f59871d5af0e0c28ed229a)) - MRDGH2821
- **(hk)** ignore agent files form formatting - ([389782d](https://github.com/MRDGH2821/copier-mr-mise/commit/389782d7d7330465693840b0615db64e902ad7cc)) - MRDGH2821
- **(hk)** stop excluding template files in generated projects - ([3938787](https://github.com/MRDGH2821/copier-mr-mise/commit/3938787809451cbd12169c456556ffc71314c3f1)) - MRDGH2821
- **(hk)** update steps - ([27e06f6](https://github.com/MRDGH2821/copier-mr-mise/commit/27e06f658953fb94340c3ed8baa9b9e8fda54294)) - MRDGH2821
- **(hk)** fix config - ([49b0e25](https://github.com/MRDGH2821/copier-mr-mise/commit/49b0e253e0b2bc5082b7f15770e1b527ba17d395)) - MRDGH2821
- **(hk)** sync config - ([f20d487](https://github.com/MRDGH2821/copier-mr-mise/commit/f20d487d7663891acf7586bf2d674345ab4bad35)) - MRDGH2821
- **(hk)** update config - ([c8cd4df](https://github.com/MRDGH2821/copier-mr-mise/commit/c8cd4df758a22bd12d712732efa28b4efa59933c)) - MRDGH2821
- **(jscpd)** ignore agent instruction files - ([1942a01](https://github.com/MRDGH2821/copier-mr-mise/commit/1942a0152c4bef8979b2f4f0c8ab796b44ff764c)) - MRDGH2821
- **(jscpd)** drop ignores that only applied to this template repo - ([3a6e931](https://github.com/MRDGH2821/copier-mr-mise/commit/3a6e93141e721f3df3d730cf3cce9879325a8bc2)) - MRDGH2821
- **(mise)** attach the schema to the relocated config - ([2a782ed](https://github.com/MRDGH2821/copier-mr-mise/commit/2a782ed31bcb73d4f72fb64ee72310077f30b11c)) - MRDGH2821
- **(mise)** update output list - ([024c286](https://github.com/MRDGH2821/copier-mr-mise/commit/024c2865dc8d65d12a751fa45a49e04b4cb3966d)) - MRDGH2821
- **(zed)** diff the relocated mise config - ([92dc6c8](https://github.com/MRDGH2821/copier-mr-mise/commit/92dc6c83bdc96053b35b6af92204c9122da9438e)) - MRDGH2821
- merge pull request #13 from MRDGH2821/MRDGH2821/split-agents.md - ([bf71d25](https://github.com/MRDGH2821/copier-mr-mise/commit/bf71d256f2fc7bddd32e9c50eb4674f9f471f9aa)) - Mihir Rabade
- merge pull request #14 from MRDGH2821/automation/mise-tool-updates - ([ee96ee1](https://github.com/MRDGH2821/copier-mr-mise/commit/ee96ee1597a08ad2cec8da66b2ae42a0dad66fb1)) - Mihir Rabade
- merge pull request #16 from MRDGH2821/mrdgh2821/docs/mise-lockfile-hooks - ([fcb543b](https://github.com/MRDGH2821/copier-mr-mise/commit/fcb543b6e1e1375335086a32665943fe2af3f1ca)) - Mihir Rabade
- ignore agents.md from formatting - ([aedadb2](https://github.com/MRDGH2821/copier-mr-mise/commit/aedadb2b2b6cae66b1202cd2cd64aa511c7eebfc)) - MRDGH2821
- add sorting directives - ([2c63f32](https://github.com/MRDGH2821/copier-mr-mise/commit/2c63f3233f38d61af0950dfaaad34750b4efb0cb)) - MRDGH2821
- merge pull request #15 from MRDGH2821/mrdgh2821/refactor/conditional-capability-guidance - ([b3e6536](https://github.com/MRDGH2821/copier-mr-mise/commit/b3e6536f6f64d427b16f983c61c0fa20c807323b)) - Mihir Rabade
- add lychee ignore config - ([786e341](https://github.com/MRDGH2821/copier-mr-mise/commit/786e341d887779b93ecf4e5abeb76d6acce362d8)) - MRDGH2821
- add v8rignore - ([e1fc6bd](https://github.com/MRDGH2821/copier-mr-mise/commit/e1fc6bdb44e8c08d55bfe22555e114a7986b4b6a)) - MRDGH2821
- merge pull request #17 from MRDGH2821/MRDGH2821/fix/megalinter - ([a9bc1ec](https://github.com/MRDGH2821/copier-mr-mise/commit/a9bc1ec943edefadf080c80f08eaa7c130a48869)) - Mihir Rabade
- add schema url & reorder plugins - ([7244b9e](https://github.com/MRDGH2821/copier-mr-mise/commit/7244b9e823d974c5a063769fcf7dc5f427a43b96)) - MRDGH2821
- unpin versions - ([3da64a5](https://github.com/MRDGH2821/copier-mr-mise/commit/3da64a535e8d6670b5ade4f541c508aa6d485167)) - MRDGH2821
- merge pull request #20 from MRDGH2821/MRDGH2821/fix/mise-toml-migration - ([fe2fad9](https://github.com/MRDGH2821/copier-mr-mise/commit/fe2fad9a73f24f5654e7da3ea99d65f73628c782)) - Mihir Rabade
- update refs - ([14048cf](https://github.com/MRDGH2821/copier-mr-mise/commit/14048cfde06d43b116b579dda78bb1ecd8c2625f)) - MRDGH2821
- update deps - ([7c5dc97](https://github.com/MRDGH2821/copier-mr-mise/commit/7c5dc97226a116000095bd1ddd7c946ef311fa2f)) - MRDGH2821

### Refactoring

- **(copier)** defer event-specific capability guidance - ([17d6cd7](https://github.com/MRDGH2821/copier-mr-mise/commit/17d6cd73ed033a3628b9310918c3e5b8789be855)) - MRDGH2821
- **(copier)** remove alwaysApply flags - ([040e5bf](https://github.com/MRDGH2821/copier-mr-mise/commit/040e5bf709e904795cede2aa9b3fbe919fb3f983)) - MRDGH2821
- **(copier)** defer root event-specific rules - ([df7046e](https://github.com/MRDGH2821/copier-mr-mise/commit/df7046ef137068f2f7260a5d77c5a583dcd82449)) - MRDGH2821
- move mise config in .config - ([1787ed7](https://github.com/MRDGH2821/copier-mr-mise/commit/1787ed727e1f932107455be3268f1c5f7a14b4ac)) - MRDGH2821

### Style

- format file - ([f6df4f7](https://github.com/MRDGH2821/copier-mr-mise/commit/f6df4f733534340c343c2e5a8cf9ce5d0f401df2)) - MRDGH2821
- format files - ([02d55c0](https://github.com/MRDGH2821/copier-mr-mise/commit/02d55c0c1ff43ec0af626cfb099aaf1fbf5affb4)) - MRDGH2821
- format files - ([16bdde4](https://github.com/MRDGH2821/copier-mr-mise/commit/16bdde408e3fb57a7652f74557602509b9545d2c)) - MRDGH2821
- format files & fix linter errors - ([d2ea950](https://github.com/MRDGH2821/copier-mr-mise/commit/d2ea9508982b90426b9c4e163f3ab62ed7614122)) - MRDGH2821
- format files - ([7733217](https://github.com/MRDGH2821/copier-mr-mise/commit/7733217c0c0ba6c32bf1d3b4d6ed48e8fdd8ea69)) - MRDGH2821
- format files - ([518cfae](https://github.com/MRDGH2821/copier-mr-mise/commit/518cfae41e9388150b2a58cc08024ec4d4eccd4a)) - MRDGH2821

### Build

- **(mise)** update tool versions - ([b6ee8e1](https://github.com/MRDGH2821/copier-mr-mise/commit/b6ee8e11f00f7904cfbc13fa998384666dd83e70)) - MRDGH2821
- **(mise)** mirror lockfile auto-prune setting - ([b8edffc](https://github.com/MRDGH2821/copier-mr-mise/commit/b8edffc46f7966802cc691cdc607ccf0f3ba3d60)) - MRDGH2821
- **(mise)** update versions - ([1356bb9](https://github.com/MRDGH2821/copier-mr-mise/commit/1356bb9e019adf09171afefea8838dd2b7def581)) - MRDGH2821
- **(mise)** update versions - ([8146e28](https://github.com/MRDGH2821/copier-mr-mise/commit/8146e289524fd14da219cf8df83007eb984b2c58)) - MRDGH2821
- **(mise)** enable experimental mode - ([5c37d65](https://github.com/MRDGH2821/copier-mr-mise/commit/5c37d65eb0258e56f9e7b40baf7c255e61312660)) - MRDGH2821
- **(mise)** update lock files - ([1e02540](https://github.com/MRDGH2821/copier-mr-mise/commit/1e02540c1a850c2b8397012661683cf11ea3fe62)) - MRDGH2821
- **(mise)** update versions - ([e0e10e5](https://github.com/MRDGH2821/copier-mr-mise/commit/e0e10e53fc960d46aaa0ccbd7d949944108c17d6)) - MRDGH2821
- **(mise)** update lock files - ([70568f5](https://github.com/MRDGH2821/copier-mr-mise/commit/70568f58f9eef28d320af6ea2702eff3133f4df9)) - MRDGH2821
- update versions - ([bb78810](https://github.com/MRDGH2821/copier-mr-mise/commit/bb788105f9bdd98bd4e8b65e2e70219e1555fa77)) - MRDGH2821
- update lock file - ([0b183ad](https://github.com/MRDGH2821/copier-mr-mise/commit/0b183ad3391786de83fd39aafacc0e976514f6cf)) - MRDGH2821

### Ci

- **(github)** stage the relocated mise config on tool updates - ([3f51acf](https://github.com/MRDGH2821/copier-mr-mise/commit/3f51acfa1b559d1c4a922037b1ed09a6bf10a72f)) - MRDGH2821
- **(mise)** key the GitLab cache on the relocated config - ([94afa41](https://github.com/MRDGH2821/copier-mr-mise/commit/94afa416670da608a861a08af596848becccd6ef)) - MRDGH2821
- update refs - ([553460b](https://github.com/MRDGH2821/copier-mr-mise/commit/553460be470a70a6f177985db206602e7cb28bf8)) - MRDGH2821
- update refs - ([4274c4b](https://github.com/MRDGH2821/copier-mr-mise/commit/4274c4b9e705ca7902b80eb70d389b3ed0a0faa4)) - MRDGH2821

---

## [0.23.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.22.1..v0.23.0) - 2026-10-22

### Bug Fixes

- **(copier)** normalize composed instruction headings - ([268eb0f](https://github.com/MRDGH2821/copier-mr-mise/commit/268eb0f1e963ef10b09976e342035ccccb9235d8)) - MRDGH2821
- fix path & syntax - ([173d6ac](https://github.com/MRDGH2821/copier-mr-mise/commit/173d6ac683cc27a5fe38838dee6b97c0f934d2c9)) - MRDGH2821
- ignore generated AGENTS.md & CLAUDE.md - ([b614213](https://github.com/MRDGH2821/copier-mr-mise/commit/b6142131a904cf8efb68ff327f7181600dcf67a2)) - MRDGH2821
- fix paths - ([b8a4c82](https://github.com/MRDGH2821/copier-mr-mise/commit/b8a4c824876f2794030f264d63672032cb711497)) - MRDGH2821

### Documentation

- require atomic conventional commits - ([bd958d9](https://github.com/MRDGH2821/copier-mr-mise/commit/bd958d95799fcde915d44149b43c884141d49a9c)) - MRDGH2821
- rename title - ([72f21fd](https://github.com/MRDGH2821/copier-mr-mise/commit/72f21fd8540d64bbb5ba8663e160e3165143158d)) - MRDGH2821

### Features

- **(mise)** add more files to watch - ([a5f94fd](https://github.com/MRDGH2821/copier-mr-mise/commit/a5f94fd7ace0a1928ba091b9d11c0ce331ffeaf4)) - MRDGH2821
- change baseline instructions - ([629357d](https://github.com/MRDGH2821/copier-mr-mise/commit/629357deb6eda00266997cc10163eb825e766c36)) - MRDGH2821

### Miscellaneous Chores

- **(mise)** refresh Capa dependency lockfile - ([44526bd](https://github.com/MRDGH2821/copier-mr-mise/commit/44526bd4cda0bc283a2370891b8208a789a2e06a)) - MRDGH2821
- merge pull request #12 from MRDGH2821/mrdgh2821/fix/forgejo-ci - ([b45fb38](https://github.com/MRDGH2821/copier-mr-mise/commit/b45fb3830ef6e83607c5524abb1eaa78c7b6307c)) - Mihir Rabade
- update lockfile - ([d5edda7](https://github.com/MRDGH2821/copier-mr-mise/commit/d5edda703cf21a125497b4770f1101d488a676ec)) - MRDGH2821
- install ai capabilities - ([96af138](https://github.com/MRDGH2821/copier-mr-mise/commit/96af1386f290e4cb782b1f82af25ad48458c5ecb)) - MRDGH2821
- use instructions & rules from template - ([7a082bd](https://github.com/MRDGH2821/copier-mr-mise/commit/7a082bdce2cacfe9ef0718b1ff69d4537116b1fd)) - MRDGH2821
- fix syntax and format file - ([0033f34](https://github.com/MRDGH2821/copier-mr-mise/commit/0033f340d0e26bd9319ebcf6445a0655660f6716)) - MRDGH2821
- sync with root - ([2d116b3](https://github.com/MRDGH2821/copier-mr-mise/commit/2d116b311f5bcd814fb874284c2e239ad5e233b7)) - MRDGH2821
- update agents.md - ([a6fa29d](https://github.com/MRDGH2821/copier-mr-mise/commit/a6fa29dd312001e7bee578ff883e1f7c5bc8bdad)) - MRDGH2821
- update AGENTS.md - ([9b01ec2](https://github.com/MRDGH2821/copier-mr-mise/commit/9b01ec24a1a21c245eaf99805c5fc14de74d3450)) - MRDGH2821

### Refactoring

- **(copier)** compose agent instructions from focused sources - ([f681bf9](https://github.com/MRDGH2821/copier-mr-mise/commit/f681bf940564994c81f8122445be49b1a5379d1a)) - MRDGH2821
- rename titles & files - ([07b5b91](https://github.com/MRDGH2821/copier-mr-mise/commit/07b5b91ffa07b8166ac6dcaf304a2f9588e9912c)) - MRDGH2821
- rename file - ([17e0923](https://github.com/MRDGH2821/copier-mr-mise/commit/17e0923747ce408b50b40049342c735f6fcc0bca)) - MRDGH2821

### Style

- add final newlines to work notes - ([8c42be4](https://github.com/MRDGH2821/copier-mr-mise/commit/8c42be4befe9ceb99cb92ce249192fcc824ea33f)) - MRDGH2821
- format files - ([1462f3d](https://github.com/MRDGH2821/copier-mr-mise/commit/1462f3d9e1670c7f5de896611172d0c7168f4a42)) - MRDGH2821
- format files - ([69484da](https://github.com/MRDGH2821/copier-mr-mise/commit/69484da2b2ff48f74d155d6918adaa20dd48a6eb)) - MRDGH2821
- format files - ([2b975cb](https://github.com/MRDGH2821/copier-mr-mise/commit/2b975cbcd092ef77caa87668330a1396a10b93b0)) - MRDGH2821

---

## [0.22.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.22.0..v0.22.1) - 2026-10-22

### Bug Fixes

- fix forgejo actions & pins - ([18fafbb](https://github.com/MRDGH2821/copier-mr-mise/commit/18fafbb6e6fc4e9840e33ee3d9fa022efa0d921b)) - MRDGH2821

### Documentation

- mention Forgejo contribution pipeline - ([757b0ac](https://github.com/MRDGH2821/copier-mr-mise/commit/757b0ac36d515cc5cdf954ba217f3c7d13ed5a62)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #10 from MRDGH2821/automation/mise-tool-updates - ([8c6b159](https://github.com/MRDGH2821/copier-mr-mise/commit/8c6b15909d0508b3867883e63832c658c1e28c55)) - Mihir Rabade

### Build

- **(mise)** update tool versions - ([fcdea81](https://github.com/MRDGH2821/copier-mr-mise/commit/fcdea81d08922caf616015c41a7bf78ae5bc16da)) - MRDGH2821
- update lock files - ([25fff60](https://github.com/MRDGH2821/copier-mr-mise/commit/25fff6018b47ef0ab9099b95d41e5e1244eee612)) - MRDGH2821
- update tools & locks - ([1a317e8](https://github.com/MRDGH2821/copier-mr-mise/commit/1a317e831f0fb60d58e0b4e448424f9abcfa0ea6)) - MRDGH2821

### Ci

- update & pin sha - ([ba0f2da](https://github.com/MRDGH2821/copier-mr-mise/commit/ba0f2da9d9c250d9723be83fd7a51131bbc893d5)) - MRDGH2821
- remove & fix actions - ([1eafe26](https://github.com/MRDGH2821/copier-mr-mise/commit/1eafe268c002dfa21fe0c534b385eb343fbf8566)) - MRDGH2821
- use Forgejo-native fixer PRs - ([736fb03](https://github.com/MRDGH2821/copier-mr-mise/commit/736fb03fefa9eb98632d0a890b8e76f18a52fd0e)) - MRDGH2821

---

## [0.22.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.21.1..v0.22.0) - 2026-10-20

### Bug Fixes

- **(copier)** correct updater preview artifact path - ([75484f3](https://github.com/MRDGH2821/copier-mr-mise/commit/75484f33c0d8474bae210deabba6e7c130ee8425)) - MRDGH2821

### Features

- **(hk)** remove mise step - ([11be111](https://github.com/MRDGH2821/copier-mr-mise/commit/11be1113ddfe7a9789f91eb2cbf77d2cdb6228cc)) - MRDGH2821
- add mise schema - ([a790731](https://github.com/MRDGH2821/copier-mr-mise/commit/a790731cc044c16ae8f6ed780df3bf0ee4cb1a00)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #11 from MRDGH2821/MRDGH2821/fix/copier-updater-preview-path - ([437b886](https://github.com/MRDGH2821/copier-mr-mise/commit/437b886e1678101e113e6a6174061dcfbec3acbf)) - Mihir Rabade
- sync with root - ([d456154](https://github.com/MRDGH2821/copier-mr-mise/commit/d4561549db743b7c0bd986bcd4ba4f608c5e5ebd)) - MRDGH2821

---

## [0.21.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.21.0..v0.21.1) - 2026-10-19

### Bug Fixes

- **(hk)** remove pre-push hooks - ([548f753](https://github.com/MRDGH2821/copier-mr-mise/commit/548f7534b914776147a5b17162b00725b4bec434)) - MRDGH2821

---

## [0.21.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.20.0..v0.21.0) - 2026-10-19

### Features

- add gitea in cliff.toml - ([a3ec49a](https://github.com/MRDGH2821/copier-mr-mise/commit/a3ec49a57db6f911b440dd02bb4079184bd646a6)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #9 from MRDGH2821/automation/mise-tool-updates - ([12e5d4e](https://github.com/MRDGH2821/copier-mr-mise/commit/12e5d4ea796be2300a75001c242852d2fb5280f3)) - Mihir Rabade

### Build

- **(mise)** update tool versions - ([16d1993](https://github.com/MRDGH2821/copier-mr-mise/commit/16d19934b545b989bf9d02c06dc4b46e91e57233)) - MRDGH2821
- **(mise)** update lock files - ([5831753](https://github.com/MRDGH2821/copier-mr-mise/commit/583175353df2b1963fa7c1e76a79b2e51e5e9e17)) - MRDGH2821

---

## [0.20.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.19.0..v0.20.0) - 2026-10-19

### Bug Fixes

- **(copier)** use documented issue form metadata - ([874531a](https://github.com/MRDGH2821/copier-mr-mise/commit/874531a462faf0ca78d4a91ff25a3516dfe00483)) - MRDGH2821
- **(mise)** unblock tool update PR creation - ([9a3e68f](https://github.com/MRDGH2821/copier-mr-mise/commit/9a3e68fa2659f7e02e6fcdc6f2978fd52d7ecc5d)) - MRDGH2821

### Features

- **(copier)** add Forgejo CI option - ([e4b7163](https://github.com/MRDGH2821/copier-mr-mise/commit/e4b716390dc510ebfb95b552b7ece249e5b2ddc5)) - MRDGH2821
- **(mise)** update Forgejo CLI pin automatically - ([13bdbba](https://github.com/MRDGH2821/copier-mr-mise/commit/13bdbbace72b20a1df7d8edf90a56aed822cb7ae)) - MRDGH2821
- add forgejo - ([c8307a4](https://github.com/MRDGH2821/copier-mr-mise/commit/c8307a4101bcb9a0241ebdc26ee31a83790843c3)) - MRDGH2821

### Miscellaneous Chores

- merge pull request #7 from MRDGH2821/automation/mise-tool-updates - ([106f064](https://github.com/MRDGH2821/copier-mr-mise/commit/106f06447c0aa303c198a4bc7dc9edda50968c84)) - Mihir Rabade
- merge pull request #8 from MRDGH2821/automation/mise-tool-updates - ([55dd979](https://github.com/MRDGH2821/copier-mr-mise/commit/55dd979051edfaca2eb3d259ced6047b5e793041)) - Mihir Rabade

### Build

- **(mise)** update tool versions - ([85d731e](https://github.com/MRDGH2821/copier-mr-mise/commit/85d731e6de164ed4912a109123aca97de49fb448)) - MRDGH2821
- **(mise)** update lock files - ([96a05e9](https://github.com/MRDGH2821/copier-mr-mise/commit/96a05e9bcbd5763afa251402a829521377857dcf)) - MRDGH2821
- **(mise)** update tool versions - ([19249dc](https://github.com/MRDGH2821/copier-mr-mise/commit/19249dc1c763c1d3205e51d02ddf1d17602efe25)) - MRDGH2821

### Ci

- **(copier)** adapt template update workflow for Forgejo - ([a878d31](https://github.com/MRDGH2821/copier-mr-mise/commit/a878d31bd5756b29b3e17d66cd72a6d955ac1c2e)) - MRDGH2821
- **(mise)** add manual trigger for tool updates - ([e81706d](https://github.com/MRDGH2821/copier-mr-mise/commit/e81706d49ef5d6467430c207371c943e1e79c76f)) - MRDGH2821
- fix permissions - ([1e0e180](https://github.com/MRDGH2821/copier-mr-mise/commit/1e0e1805d14cf163be713b41d2eb37cbd9a919d5)) - MRDGH2821
- remove global ci permissions - ([aa0e1f3](https://github.com/MRDGH2821/copier-mr-mise/commit/aa0e1f3b17ddd2e0f741943972c9252c7f28eb69)) - MRDGH2821

---

## [0.19.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.18.0..v0.19.0) - 2026-10-17

### Bug Fixes

- fix syntax - ([b60d467](https://github.com/MRDGH2821/copier-mr-mise/commit/b60d467a59517938667a8a10673f8f2cdf924bb8)) - MRDGH2821

### Documentation

- **(copier)** add review co-author footer guidance - ([0622fcb](https://github.com/MRDGH2821/copier-mr-mise/commit/0622fcb95b029cccceeab632bfc211a3077b4969)) - MRDGH2821
- add copier link - ([bb31f6d](https://github.com/MRDGH2821/copier-mr-mise/commit/bb31f6d82e3ea0f98fc39ebb7599d3e8977448a9)) - MRDGH2821
- add links for mise - ([88eeca0](https://github.com/MRDGH2821/copier-mr-mise/commit/88eeca0fe00bb0064e71b383c3d4a437e0abe0c5)) - MRDGH2821

### Features

- use task to regenerate mise wrapper - ([f537492](https://github.com/MRDGH2821/copier-mr-mise/commit/f537492a2890a1d88a88102d825d9e65bdca26a6)) - MRDGH2821
- migrate yamlfix options to ryl - ([52eac9e](https://github.com/MRDGH2821/copier-mr-mise/commit/52eac9ef80f41f924f2d520aa5a1b2501f4040cf)) - MRDGH2821
- update tool versions - ([e3ab889](https://github.com/MRDGH2821/copier-mr-mise/commit/e3ab889673978e1ed3c9f58c0b0078a238dbb157)) - MRDGH2821
- update hooks - ([7862ec3](https://github.com/MRDGH2821/copier-mr-mise/commit/7862ec399238e2eec068672b7ed91ac8b62419c5)) - MRDGH2821
- sync configs - ([710b293](https://github.com/MRDGH2821/copier-mr-mise/commit/710b29309e763f9dd45f006f7d348c8452477510)) - MRDGH2821
- migrate treefmt config to hk sorter group - ([43b8495](https://github.com/MRDGH2821/copier-mr-mise/commit/43b849524ef962481d0aec287a106fa349115760)) - MRDGH2821

### Miscellaneous Chores

- regenerate hk config - ([039f50b](https://github.com/MRDGH2821/copier-mr-mise/commit/039f50b88941fa7dc74abc68da9e6576f86edfba)) - MRDGH2821
- convert to normal quotes - ([a2a754d](https://github.com/MRDGH2821/copier-mr-mise/commit/a2a754d610e53dc87dd74c73f39a2a346fc23ac1)) - MRDGH2821
- add sync script - ([319e95c](https://github.com/MRDGH2821/copier-mr-mise/commit/319e95c8d0b8bc47390362c38ff489fa030106dc)) - MRDGH2821
- re-order steps in hk.pkl - ([fa823ec](https://github.com/MRDGH2821/copier-mr-mise/commit/fa823ecaa2d8e11d834ec64f5d1b567cf7089da3)) - MRDGH2821

### Style

- format files - ([c851f13](https://github.com/MRDGH2821/copier-mr-mise/commit/c851f1360531b091ab30b800a3e965ce08e7c9b8)) - MRDGH2821

### Build

- **(mise)** bump versions - ([04cc64f](https://github.com/MRDGH2821/copier-mr-mise/commit/04cc64fd3b66b8e87dd1d1e67e436939abfc868a)) - MRDGH2821
- update oxfmt - ([3885b23](https://github.com/MRDGH2821/copier-mr-mise/commit/3885b2379cfcd8a705c0225088408521984ab258)) - MRDGH2821
- update bun.lock - ([167680a](https://github.com/MRDGH2821/copier-mr-mise/commit/167680a4aee54bd0e18df174735cc9936044a164)) - MRDGH2821

### Ci

- update cron schedule for Mise Tool Updates workflow - ([21a9ed8](https://github.com/MRDGH2821/copier-mr-mise/commit/21a9ed87b21b53cbb70a4f3a5de8f89bb98763e2)) - Mihir Rabade
- update versions - ([03363bc](https://github.com/MRDGH2821/copier-mr-mise/commit/03363bcabc7caae9ad63e50d07541294baf56516)) - MRDGH2821

---

## [0.18.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.17.1..v0.18.0) - 2026-10-13

### Bug Fixes

- follow editor config - ([568f5fd](https://github.com/MRDGH2821/copier-mr-mise/commit/568f5fd7edfc42a7f206e9c0d9ec43f4ac753e2f)) - MRDGH2821

### Documentation

- document GitLab CI job capabilities - ([7212828](https://github.com/MRDGH2821/copier-mr-mise/commit/72128280ef49dead8df46f0298fbea66b59f0208)) - MRDGH2821

### Features

- **(copier)** add scheduled template update checks - ([94c143f](https://github.com/MRDGH2821/copier-mr-mise/commit/94c143f4edbb023f9849cf351f330a417b46beef)) - MRDGH2821
- add prepare-ci command - ([b8ccbc7](https://github.com/MRDGH2821/copier-mr-mise/commit/b8ccbc7c497ab16b3ff481b37d42f9143214058f)) - MRDGH2821
- add atomic commits skill - ([e717d11](https://github.com/MRDGH2821/copier-mr-mise/commit/e717d11849bb748fdc77b6e8da448bcc4722c294)) - MRDGH2821
- update ignores list - ([bc9de38](https://github.com/MRDGH2821/copier-mr-mise/commit/bc9de383834dcf8e80c0ca0879cbcb40392fc289)) - MRDGH2821

### Miscellaneous Chores

- remove schema directive - ([fe94744](https://github.com/MRDGH2821/copier-mr-mise/commit/fe94744cf5b2023a3c3619422cc43c59e53661e8)) - MRDGH2821
- merge pull request #5 from MRDGH2821/MRDGH2821/feat/copier-template-updates - ([8b40b5c](https://github.com/MRDGH2821/copier-mr-mise/commit/8b40b5c70c95694b9c02a6a23f66a56a86e6b38a)) - Mihir Rabade

### Style

- format files - ([bb28c03](https://github.com/MRDGH2821/copier-mr-mise/commit/bb28c038a14d0135bfe2301c25a9dcb447837c0b)) - MRDGH2821

### Build

- **(mise)** update lock files - ([cf02b95](https://github.com/MRDGH2821/copier-mr-mise/commit/cf02b95d69a3ef33d02ffa2ead0ad62a78d66cd0)) - MRDGH2821
- **(mise)** add lock files - ([b27c4d2](https://github.com/MRDGH2821/copier-mr-mise/commit/b27c4d2ca8a1ca94173bcbd094c2b3098cba25a6)) - MRDGH2821
- **(mise)** pin resolved tool versions - ([1cb08b7](https://github.com/MRDGH2821/copier-mr-mise/commit/1cb08b77ff1f55d45738b3ed5907b4f764cbaa52)) - MRDGH2821
- **(mise)** update versions - ([1db5f90](https://github.com/MRDGH2821/copier-mr-mise/commit/1db5f90cb39b893d0e768c8947e5a6b36be761f4)) - MRDGH2821
- add bun types - ([e9f9670](https://github.com/MRDGH2821/copier-mr-mise/commit/e9f96700ac4942a9fc73160dee02a007e9ecb209)) - MRDGH2821

### Ci

- **(mise)** automate weekly tool updates - ([4c40d42](https://github.com/MRDGH2821/copier-mr-mise/commit/4c40d42430df7a3ce5001e5a30b39811026d44a1)) - MRDGH2821
- check every day - ([f36f4ec](https://github.com/MRDGH2821/copier-mr-mise/commit/f36f4ec971812f753b2d231539601664b38576e9)) - MRDGH2821

---

## [0.17.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.17.0..v0.17.1) - 2026-10-06

### Bug Fixes

- add post bump hooks from root - ([293e41d](https://github.com/MRDGH2821/copier-mr-mise/commit/293e41d2c6b53c567002a13c0c98935d812d9e39)) - MRDGH2821

---

## [0.17.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.16.0..v0.17.0) - 2026-10-06

### Bug Fixes

- run oxfmt after smt - ([f1efeda](https://github.com/MRDGH2821/copier-mr-mise/commit/f1efeda3f4f1241360583112ca03edba0a6c493e)) - MRDGH2821
- run tombi-format after toml-sort - ([70488a9](https://github.com/MRDGH2821/copier-mr-mise/commit/70488a9c4c47ef156fa5e2ca1c1f1238a421ed82)) - MRDGH2821

### Documentation

- add Andrej Karpathy's guidelines - ([54e34a4](https://github.com/MRDGH2821/copier-mr-mise/commit/54e34a4c98523e1ca32475203edb14610b9db95b)) - MRDGH2821
- align shared agent guidance across root and template - ([d8f1c46](https://github.com/MRDGH2821/copier-mr-mise/commit/d8f1c46e2d8dbc3de5bba7ca04cf1a081da097d4)) - MRDGH2821
- move agent branch naming guidance to contribution guides - ([52d37b9](https://github.com/MRDGH2821/copier-mr-mise/commit/52d37b92ab896d6b4c4d3cf71a2686463c2143d0)) - MRDGH2821
- expand repository and template contribution guides - ([0057cd3](https://github.com/MRDGH2821/copier-mr-mise/commit/0057cd323e3a55357709c26597a555be4fbf4f77)) - MRDGH2821
- synchronize root and template contribution policies - ([82ca559](https://github.com/MRDGH2821/copier-mr-mise/commit/82ca559a0cd67f6f8ab3724122fe08a7f0a4508f)) - MRDGH2821
- clarify AI attribution guidance and record research - ([da14aae](https://github.com/MRDGH2821/copier-mr-mise/commit/da14aaee84f1e7094c3f350d985a2f005f2e0114)) - MRDGH2821

### Features

- install full plugin of Matt Pocock & cleanup inline rules - ([406f7b2](https://github.com/MRDGH2821/copier-mr-mise/commit/406f7b22cbfbaf3be9e42158c14b9bcc591d95ad)) - MRDGH2821
- add Andrej Karpathy guidelines - ([ca44660](https://github.com/MRDGH2821/copier-mr-mise/commit/ca44660d0e23f27cc625692f076e4807a3cd9dfa)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update words - ([bfc28db](https://github.com/MRDGH2821/copier-mr-mise/commit/bfc28db3b6c52c7105e8f109fefd7974edd76a51)) - MRDGH2821
- **(cspell)** update word list - ([d20705c](https://github.com/MRDGH2821/copier-mr-mise/commit/d20705ca5de68358fa2d0395d45436aa8453ebb1)) - MRDGH2821
- **(zed)** add diff tasks - ([a69ddf8](https://github.com/MRDGH2821/copier-mr-mise/commit/a69ddf89bd38618be377318a6152f9a97db56487)) - MRDGH2821
- refactor agents.md rules & sections - ([0618b2a](https://github.com/MRDGH2821/copier-mr-mise/commit/0618b2ad3dc9fe2473ba37f9153b9e167b04fb02)) - MRDGH2821
- add tombi schemas - ([4ca0b4f](https://github.com/MRDGH2821/copier-mr-mise/commit/4ca0b4fce4468cfd1d8e8e9c815571ca8a0b7595)) - MRDGH2821
- fix schema syntax - ([ddd3666](https://github.com/MRDGH2821/copier-mr-mise/commit/ddd3666ad87db76117f279a97ff40f5ec2c4fe0e)) - MRDGH2821
- remove inline content - ([a6cb521](https://github.com/MRDGH2821/copier-mr-mise/commit/a6cb521f7f755b623a19c80990d53e48199827ff)) - MRDGH2821
- remove inline schema directives - ([83a4c14](https://github.com/MRDGH2821/copier-mr-mise/commit/83a4c14d70798455b5129178adbe54c86dbc64a9)) - MRDGH2821
- bring back old instructions - ([b931181](https://github.com/MRDGH2821/copier-mr-mise/commit/b931181d3baba6b2a50a4eb478dd931fdfcf77a0)) - MRDGH2821
- sync config with root - ([e6b8883](https://github.com/MRDGH2821/copier-mr-mise/commit/e6b88836802e55b0e03d7b652f02bb34324ce648)) - MRDGH2821
- sync configs - ([85f1786](https://github.com/MRDGH2821/copier-mr-mise/commit/85f17867320f3bc8d46a4fec75f4034100d401fb)) - MRDGH2821
- remove empty config options - ([ef39857](https://github.com/MRDGH2821/copier-mr-mise/commit/ef398571168a6bacd24964daab2e23d00c13d57f)) - MRDGH2821
- add post bump hook - ([05586b7](https://github.com/MRDGH2821/copier-mr-mise/commit/05586b7a73004d6f10fc192cbfb6f95afa88d341)) - MRDGH2821

### Style

- format files - ([d16e4ae](https://github.com/MRDGH2821/copier-mr-mise/commit/d16e4ae4e7bba089e6cf49900892e89955d5c71d)) - MRDGH2821

### Build

- **(mise)** update tools & lock files - ([4afffdd](https://github.com/MRDGH2821/copier-mr-mise/commit/4afffddf932dc8370b41f02cdd79a451a17192ab)) - MRDGH2821
- remove oxfmt - ([bcdeaee](https://github.com/MRDGH2821/copier-mr-mise/commit/bcdeaee4b3841ce73c102cdd3862b712c9d3db36)) - MRDGH2821
- update oxfmt version - ([21d9311](https://github.com/MRDGH2821/copier-mr-mise/commit/21d93118c5a0d6fd250f6ea832d74daf0a310b3a)) - MRDGH2821

---

## [0.16.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.15.5..v0.16.0) - 2026-09-28

### Bug Fixes

- fix oxfmt references and editorconfig - ([dc5f52f](https://github.com/MRDGH2821/copier-mr-mise/commit/dc5f52fd1457f6be818297167999a5bcc34c001e)) - MRDGH2821
- sync config with root - ([96671db](https://github.com/MRDGH2821/copier-mr-mise/commit/96671dbff280ba84f21be3fbd1bd1830b40797e8)) - MRDGH2821
- use proper prefixes - ([94c5975](https://github.com/MRDGH2821/copier-mr-mise/commit/94c59752270dfe1166166666f4b482caee043d6b)) - MRDGH2821

### Features

- **(mise)** add task alias - ([5ab2bd0](https://github.com/MRDGH2821/copier-mr-mise/commit/5ab2bd005468fcb69b643efa1d2db5db571690a8)) - MRDGH2821
- add oxfmt & editorconfig - ([09b1126](https://github.com/MRDGH2821/copier-mr-mise/commit/09b1126a51fcb8461503d73eec241f53162f297e)) - MRDGH2821
- add agents.md marker - ([e643935](https://github.com/MRDGH2821/copier-mr-mise/commit/e64393546a98e26df42b26a04cd09fe7b6849676)) - MRDGH2821
- add placeholder hook & remove checklist - ([520bd1f](https://github.com/MRDGH2821/copier-mr-mise/commit/520bd1f3f74432a5d644aa88b6f5b3bf0433dabb)) - MRDGH2821
- sync template with root - ([e708e1c](https://github.com/MRDGH2821/copier-mr-mise/commit/e708e1cb38b735466e5304060227006b5627a83f)) - MRDGH2821

### Miscellaneous Chores

- update config - ([9540bc7](https://github.com/MRDGH2821/copier-mr-mise/commit/9540bc70877ac99f3969bd2c1e4b49041f9f951a)) - MRDGH2821
- merge ignore list into oxfmt - ([7e9ab4c](https://github.com/MRDGH2821/copier-mr-mise/commit/7e9ab4cc2b70e3581e41863832b5fca28e90d4e4)) - MRDGH2821
- update ignores - ([69bc6c8](https://github.com/MRDGH2821/copier-mr-mise/commit/69bc6c86391908721f58936b909a140ea4c34406)) - MRDGH2821

### Style

- format files - ([f8424b4](https://github.com/MRDGH2821/copier-mr-mise/commit/f8424b4979fb5151e0e0216228a488c251c0b949)) - MRDGH2821

### Build

- **(mise)** bump versions - ([36ab6b1](https://github.com/MRDGH2821/copier-mr-mise/commit/36ab6b114d476a018b0aaf50442fb728777ad377)) - MRDGH2821

### Ci

- **(mise)** run mise check on specific branches - ([910b776](https://github.com/MRDGH2821/copier-mr-mise/commit/910b7769a9b33f93f1664e1fa9a4180a7e23ebac)) - MRDGH2821

---

## [0.15.5](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.15.4..v0.15.5) - 2026-09-19

### Bug Fixes

- **(megalinter)** exclude .mise sidecars from vulnerability scanning - ([f0aa52b](https://github.com/MRDGH2821/copier-mr-mise/commit/f0aa52bea147ef53d023ba6362624f06eace006a)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update words - ([db370a2](https://github.com/MRDGH2821/copier-mr-mise/commit/db370a21ea467b530109443f319e59f9a57c25ca)) - MRDGH2821

---

## [0.15.4](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.15.3..v0.15.4) - 2026-09-19

### Bug Fixes

- **(cocogitto)** ignore merge commits in cog check - ([963f587](https://github.com/MRDGH2821/copier-mr-mise/commit/963f5877af17f5c365e178a22c21822319f5de48)) - MRDGH2821
- exclude lockfiles from content linters/formatters - ([6cfc67b](https://github.com/MRDGH2821/copier-mr-mise/commit/6cfc67bd4936491fce499b12bfbfd209f40080fb)) - MRDGH2821

### Documentation

- add checklist for end users - ([19147a5](https://github.com/MRDGH2821/copier-mr-mise/commit/19147a54400debee045190b824ef906374827faa)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update words - ([0244a23](https://github.com/MRDGH2821/copier-mr-mise/commit/0244a23c1de07cc29aa1da44ab6faed0d94644bd)) - MRDGH2821
- gitignore local agent-talk identity directory - ([0b8134c](https://github.com/MRDGH2821/copier-mr-mise/commit/0b8134cd56ef3e782321ba4aacd149f5c68a1b89)) - MRDGH2821
- no need for this as gitignore-tidy formats it - ([0b71df5](https://github.com/MRDGH2821/copier-mr-mise/commit/0b71df549251345a294704270857f5aa4be140ba)) - MRDGH2821
- quote link - ([fc1a902](https://github.com/MRDGH2821/copier-mr-mise/commit/fc1a90221d0e972d8d5ac63d9548f61ae618ec26)) - MRDGH2821
- merge pull request #1 from MRDGH2821/fix/lockfile-lint-exclusions - ([54a1c2d](https://github.com/MRDGH2821/copier-mr-mise/commit/54a1c2d6a4b8d6b37a70cc8ae536518b8006cf58)) - Mihir Rabade

### Ci

- **(mise)** restrict checks on pull requests - ([00fe7b3](https://github.com/MRDGH2821/copier-mr-mise/commit/00fe7b3792cb71575ca31c56cccc9ccbdaca1240)) - MRDGH2821
- add forgejo compatibility - ([fc73582](https://github.com/MRDGH2821/copier-mr-mise/commit/fc73582b1d36ea25099f51540b8c89185f6b66a8)) - MRDGH2821
- remove forgejo compatibility - ([595bb49](https://github.com/MRDGH2821/copier-mr-mise/commit/595bb49a89ea06629d3847e62ba298e7afb5bda7)) - MRDGH2821

---

## [0.15.3](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.15.2..v0.15.3) - 2026-09-19

### Bug Fixes

- **(mise)** apply ci suggested fixes - ([11aff8a](https://github.com/MRDGH2821/copier-mr-mise/commit/11aff8a68dd5c063e5122856b150ef5c324b00dc)) - MRDGH2821
- commit mise lock sidecar files - ([bc40cd2](https://github.com/MRDGH2821/copier-mr-mise/commit/bc40cd2d50c15d29d74b8670aed13eb44c4976b9)) - MRDGH2821
- exclude mise sidecars from being formatted - ([ddc8b8b](https://github.com/MRDGH2821/copier-mr-mise/commit/ddc8b8b2c58ac97a7c652a1e7217466f35086112)) - MRDGH2821

---

## [0.15.2](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.15.1..v0.15.2) - 2026-09-19

### Bug Fixes

- fix postinstalls for ci - ([b347805](https://github.com/MRDGH2821/copier-mr-mise/commit/b347805ed4969d385ffe4709f0c56c30f4259826)) - MRDGH2821

---

## [0.15.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.15.0..v0.15.1) - 2026-09-19

### Bug Fixes

- fix config - ([67f8938](https://github.com/MRDGH2821/copier-mr-mise/commit/67f8938b411c7d18b36f8e0b99161b171ad6dec1)) - MRDGH2821

---

## [0.15.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.14.0..v0.15.0) - 2026-09-19

### Features

- update configs - ([37fb441](https://github.com/MRDGH2821/copier-mr-mise/commit/37fb441b0ef91959906c4aabc9fdd9bb3027af19)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update words - ([fcb270b](https://github.com/MRDGH2821/copier-mr-mise/commit/fcb270bc905c9c1211114218cb0b19978f14de77)) - MRDGH2821
- remove empty tables - ([de85b07](https://github.com/MRDGH2821/copier-mr-mise/commit/de85b074d359777c6d57cc5190e933500af3d155)) - MRDGH2821

### Refactoring

- rearrange tools & ownerships - ([4f477f9](https://github.com/MRDGH2821/copier-mr-mise/commit/4f477f9ca96403408a361974bda4643f8e092b02)) - MRDGH2821

### Style

- format files - ([fa15468](https://github.com/MRDGH2821/copier-mr-mise/commit/fa15468f6afc321aa3cba9518f334e247b3c0c12)) - MRDGH2821

### Build

- **(mise)** use precompiled binary from github - ([857e867](https://github.com/MRDGH2821/copier-mr-mise/commit/857e867b0e98ddc2f639bf171f7ed23927e5f593)) - MRDGH2821

---

## [0.14.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.13.0..v0.14.0) - 2026-09-18

### Bug Fixes

- use official gh cli skill - ([9da86e2](https://github.com/MRDGH2821/copier-mr-mise/commit/9da86e233fa348cf2eab6eeff4453e91430689a1)) - MRDGH2821

### Features

- install gh or glab as per ci - ([41cc3ad](https://github.com/MRDGH2821/copier-mr-mise/commit/41cc3add7630da0494057fb1417baedfe10cbe89)) - MRDGH2821

### Miscellaneous Chores

- **(mise)** update lock files - ([7182fb6](https://github.com/MRDGH2821/copier-mr-mise/commit/7182fb69216bba912b97843596b1cb16ea99c426)) - MRDGH2821

### Build

- **(mise)** install gh cli - ([f91f9de](https://github.com/MRDGH2821/copier-mr-mise/commit/f91f9dedfd9fb7a4b4c1c22e1ad54a55c5c15e18)) - MRDGH2821
- **(mise)** bump capa version - ([c616612](https://github.com/MRDGH2821/copier-mr-mise/commit/c616612df0ab57b54bba5d07b4404236036cc5ef)) - MRDGH2821
- bump prettier version - ([ff3b0d2](https://github.com/MRDGH2821/copier-mr-mise/commit/ff3b0d221e1f09e435bd1356d1c8b4c45cc42b08)) - MRDGH2821

---

## [0.13.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.12.3..v0.13.0) - 2026-09-17

### Bug Fixes

- **(copier)** exclude capabilities.yaml when skills are disabled - ([07465e3](https://github.com/MRDGH2821/copier-mr-mise/commit/07465e309453aab4cd9cba781f8c5458c76386b5)) - MRDGH2821
- **(cspell)** add words from recent commit messages - ([8464635](https://github.com/MRDGH2821/copier-mr-mise/commit/8464635f0701461e50876e1bd68707cab27b390a)) - MRDGH2821
- **(hk)** sync template config with root - ([f5ad0b6](https://github.com/MRDGH2821/copier-mr-mise/commit/f5ad0b6c6878aa98e7ae55b7d5660efb94e7f4a1)) - MRDGH2821
- **(mise)** move committed wrapper to bin/mise - ([d0e803c](https://github.com/MRDGH2821/copier-mr-mise/commit/d0e803cf3ccd55402e4e27779d13043133a7f446)) - MRDGH2821
- **(mise)** regenerate template/mise.lock with full checksums - ([2b4144d](https://github.com/MRDGH2821/copier-mr-mise/commit/2b4144dff222600613a0aa1c15ee6d9a6f3d3726)) - MRDGH2821
- **(mise)** use git credentials to get around api limits - ([baac5d2](https://github.com/MRDGH2821/copier-mr-mise/commit/baac5d2cf01129df8071fb1e38e7d237f64f388d)) - MRDGH2821
- ignore more ai stuff - ([9c49c68](https://github.com/MRDGH2821/copier-mr-mise/commit/9c49c68b9a2f026f06cb8c61f1ec9575b37bbf2d)) - MRDGH2821
- use v2.0.1 in hk.pkl - ([ee0c3d9](https://github.com/MRDGH2821/copier-mr-mise/commit/ee0c3d9a5232c632d6aee85b85952c6bac0e63ea)) - MRDGH2821

### Documentation

- replace stale apm.yml references with capabilities.yaml - ([3a2b67d](https://github.com/MRDGH2821/copier-mr-mise/commit/3a2b67dce544d0ddee8b05f0ceaa3372dac3efdb)) - MRDGH2821

### Features

- **(github)** add bug report and feature request issue templates - ([089ee81](https://github.com/MRDGH2821/copier-mr-mise/commit/089ee81f50b9d189295e11a0b7a3e2c530cfb2bf)) - MRDGH2821
- **(mise)** pin versions & update tasks - ([a2d2ab4](https://github.com/MRDGH2821/copier-mr-mise/commit/a2d2ab4e14c513daece1851ae41cf21886f8ea7a)) - MRDGH2821
- **(mise)** wire up GitLab CI check for generated projects - ([822b2c0](https://github.com/MRDGH2821/copier-mr-mise/commit/822b2c04741b7e1de212660cf8bf669b19dd5254)) - MRDGH2821
- **(mise)** detect runner arch dynamically for GitLab cache key - ([a33d6cc](https://github.com/MRDGH2821/copier-mr-mise/commit/a33d6cc2913e21636d0d26cd033b6cfe5b7577fd)) - MRDGH2821
- migrate to capabilities - ([473b8f9](https://github.com/MRDGH2821/copier-mr-mise/commit/473b8f95e932f25721cfc377a8ab3c7514feaf69)) - MRDGH2821
- templatify & add taste skill - ([04cc533](https://github.com/MRDGH2821/copier-mr-mise/commit/04cc53358e6de2efc48f49135f7114fe7698668d)) - MRDGH2821
- add grill me skill - ([20a36b8](https://github.com/MRDGH2821/copier-mr-mise/commit/20a36b826a1d9043bfc099a7dfd2cd7547734dad)) - MRDGH2821
- add to-tickets skill - ([8e1d19f](https://github.com/MRDGH2821/copier-mr-mise/commit/8e1d19f046bbcc26faf315d44839824b3577cb04)) - MRDGH2821

### Miscellaneous Chores

- migrate hooks to v2.0.0 - ([1988c55](https://github.com/MRDGH2821/copier-mr-mise/commit/1988c55eb20e16e756c405f7c4065caa0522e19c)) - MRDGH2821
- update versions - ([b6d1f6d](https://github.com/MRDGH2821/copier-mr-mise/commit/b6d1f6dab210554b77302d3afa48abafc8ed49c7)) - MRDGH2821
- add lockfiles - ([1aa9928](https://github.com/MRDGH2821/copier-mr-mise/commit/1aa99286b6dc182f2a7ab6f1e0eb84dc4a3bcc76)) - MRDGH2821
- update exclusions - ([35ff3e0](https://github.com/MRDGH2821/copier-mr-mise/commit/35ff3e04b8563803ea3c098258be2e51c9f372d6)) - MRDGH2821
- use lock files & update capa - ([67f90f8](https://github.com/MRDGH2821/copier-mr-mise/commit/67f90f88c068e8e77fd1d2723d55f2d110e80bd6)) - MRDGH2821
- update lock files - ([1033f5e](https://github.com/MRDGH2821/copier-mr-mise/commit/1033f5ec1f28146473f9be8d6258f1f81534f5eb)) - MRDGH2821

### Style

- format files - ([3be89c2](https://github.com/MRDGH2821/copier-mr-mise/commit/3be89c2581482cf2a1446add1359675eeb6a7b82)) - MRDGH2821

### Build

- update hk to v2.0.0 - ([5118570](https://github.com/MRDGH2821/copier-mr-mise/commit/5118570883a97a7196557439b2e95959e21675c9)) - MRDGH2821

---

## [0.12.3](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.12.2..v0.12.3) - 2026-09-08

### Bug Fixes

- ignore apm.lock.yaml in jscpd - ([5fb64c7](https://github.com/MRDGH2821/copier-mr-mise/commit/5fb64c7706165d8b99ce3d485318dbc5d974e4ef)) - MRDGH2821

---

## [0.12.2](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.12.1..v0.12.2) - 2026-09-08

### Bug Fixes

- fix mcp command - ([b5c4b5d](https://github.com/MRDGH2821/copier-mr-mise/commit/b5c4b5d809bd73afba8de2b9956e499486a94a22)) - MRDGH2821

---

## [0.12.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.12.0..v0.12.1) - 2026-09-08

### Bug Fixes

- add paths & update refs - ([1ac9398](https://github.com/MRDGH2821/copier-mr-mise/commit/1ac939806eb64bd2210a34fbf039bdfe80c2c0b8)) - MRDGH2821

### Documentation

- add ai logs - ([9939440](https://github.com/MRDGH2821/copier-mr-mise/commit/993944052b2d007823b88269f6b506380ec127c1)) - MRDGH2821

---

## [0.12.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.11.0..v0.12.0) - 2026-09-06

### Bug Fixes

- **(megalinter)** specify jscpd file location - ([efca091](https://github.com/MRDGH2821/copier-mr-mise/commit/efca0913a34fd97cbb0be608430548ee32e4216b)) - MRDGH2821
- add migration commands - ([4c3854a](https://github.com/MRDGH2821/copier-mr-mise/commit/4c3854a595fb25d40b16d639f09717ae75f2eda2)) - MRDGH2821

### Documentation

- record cross-repo config-sync verification - ([efb608c](https://github.com/MRDGH2821/copier-mr-mise/commit/efb608ce4e2a629fb439481915d6c56a0160b743)) - MRDGH2821

### Features

- integrate cog check in mise run check - ([ac5c0a4](https://github.com/MRDGH2821/copier-mr-mise/commit/ac5c0a4f99130521ffc95814a92a26c09f726d06)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** sync template dictionary words with root - ([5eae490](https://github.com/MRDGH2821/copier-mr-mise/commit/5eae490e87cf56a9db5af897d5352acc908572f1)) - MRDGH2821
- **(megalinter)** update jscpd location - ([eae6975](https://github.com/MRDGH2821/copier-mr-mise/commit/eae6975687dbf2a9926aea291d0b581024c0cf00)) - MRDGH2821
- **(mise)** remove unused yamllint tool - ([36c617c](https://github.com/MRDGH2821/copier-mr-mise/commit/36c617cff5a5c6ca44b3f77139c1de758cd82531)) - MRDGH2821
- align mega-linter merge, v10 pins, CLAUDE exclude - ([61bc4bc](https://github.com/MRDGH2821/copier-mr-mise/commit/61bc4bcfe6161f2b97412aba2c446903791218b9)) - MRDGH2821
- ignore more agent stuff - ([6f9b50f](https://github.com/MRDGH2821/copier-mr-mise/commit/6f9b50f5ff1fe5e508e0ae86255d40f661326f1e)) - MRDGH2821
- update lock file - ([08a5e9e](https://github.com/MRDGH2821/copier-mr-mise/commit/08a5e9eca52621b20bf404fcebcd809d2ed9a69d)) - MRDGH2821
- sync template .gitignore with root ignore patterns - ([e1febc0](https://github.com/MRDGH2821/copier-mr-mise/commit/e1febc02463a05c9fd47a0cadfe31c129afcbafe)) - MRDGH2821
- drop stale yamllint glob and sync ryl key-ordering - ([2029b6b](https://github.com/MRDGH2821/copier-mr-mise/commit/2029b6b42f2ed5ae4fe929b78a6f9ab9e4c1cc8f)) - MRDGH2821
- update word list - ([d9a0fd1](https://github.com/MRDGH2821/copier-mr-mise/commit/d9a0fd14e65df44617186f725e7c28aee8ce8cb1)) - MRDGH2821
- update copier min version - ([66639fa](https://github.com/MRDGH2821/copier-mr-mise/commit/66639fa991751934abbf0cd3346d49fd153cdc33)) - MRDGH2821
- remove cspell task - ([286036e](https://github.com/MRDGH2821/copier-mr-mise/commit/286036efb0c10fbf183a81fefd0be474fa9a19c3)) - MRDGH2821

### Refactoring

- **(treefmt)** move config inside .config - ([0d7a723](https://github.com/MRDGH2821/copier-mr-mise/commit/0d7a723c30f7cca257f0b6ee8db9ccbbdc74c092)) - MRDGH2821
- **(treefmt)** relocate template jscpd/treefmt configs into .config/ - ([46c4d9c](https://github.com/MRDGH2821/copier-mr-mise/commit/46c4d9c64d9ce599c8d9ddf8b326956081ba2555)) - MRDGH2821
- move into .config - ([d0cc227](https://github.com/MRDGH2821/copier-mr-mise/commit/d0cc2276d3a4b64fae51da92dd027fa94c79ffb0)) - MRDGH2821

### Ci

- update workflow versions - ([361bf54](https://github.com/MRDGH2821/copier-mr-mise/commit/361bf544d0e493bce2c2c8ea993d331334460482)) - MRDGH2821

---

## [0.11.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.10.0..v0.11.0) - 2026-08-30

### Features

- refresh targets & add scripts - ([c70debf](https://github.com/MRDGH2821/copier-mr-mise/commit/c70debfb650e249a0867d52818cd6d5ac60c81d4)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update word list - ([4e017d9](https://github.com/MRDGH2821/copier-mr-mise/commit/4e017d9be07348ca1a9dc288bb54626d1213cb92)) - MRDGH2821
- **(treefmt)** ignore toml file for prettier - ([1e4c8b5](https://github.com/MRDGH2821/copier-mr-mise/commit/1e4c8b55ae35df173cd2963eb14c760cd3ef2e62)) - MRDGH2821
- remove prettier plugin - ([64cb372](https://github.com/MRDGH2821/copier-mr-mise/commit/64cb3727c2a098aa8190909b259556a45503c76c)) - MRDGH2821

### Refactoring

- rename file - ([3475209](https://github.com/MRDGH2821/copier-mr-mise/commit/34752093c1ad938c076e85ca8e9ff4b6689bf39c)) - MRDGH2821

---

## [0.10.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.9.0..v0.10.0) - 2026-08-29

### Documentation

- recommend project-level .config directory in template - ([ec2148d](https://github.com/MRDGH2821/copier-mr-mise/commit/ec2148dc28689e11a484256c09c8d1e49caa9e09)) - MRDGH2821
- update sentence - ([ab964c1](https://github.com/MRDGH2821/copier-mr-mise/commit/ab964c109bd8e97de387fea9aa318f0542d80a32)) - MRDGH2821

### Features

- add tombi config - ([49eb841](https://github.com/MRDGH2821/copier-mr-mise/commit/49eb841278f7260a23159c6748f98f3eebd09b4c)) - MRDGH2821
- migrate from yamllint to ryl - ([d4767c6](https://github.com/MRDGH2821/copier-mr-mise/commit/d4767c6b173b7cab444df49ea6730de5d408f42a)) - MRDGH2821
- add typos config - ([a46ec19](https://github.com/MRDGH2821/copier-mr-mise/commit/a46ec192383dfab5a6573f2e0b9e6ea002cfbb15)) - MRDGH2821

### Miscellaneous Chores

- finalise ryl over yamllint - ([763be55](https://github.com/MRDGH2821/copier-mr-mise/commit/763be558a6ec5390745288c0d0290995324a87bb)) - MRDGH2821

### Refactoring

- move configs inside subfolder - ([9fa13ea](https://github.com/MRDGH2821/copier-mr-mise/commit/9fa13ea010c7205113460fbd4ffa78e7458fba53)) - MRDGH2821
- move config in subfolder - ([78da1ac](https://github.com/MRDGH2821/copier-mr-mise/commit/78da1ac9b46b0347d706d0041aa234f54ff748ec)) - MRDGH2821
- move hk.pkl in .config - ([464f7d0](https://github.com/MRDGH2821/copier-mr-mise/commit/464f7d0e569b1dfddaad778be0734ee5d675c3d6)) - MRDGH2821
- align template/ config layout with root's .config structure - ([423ffff](https://github.com/MRDGH2821/copier-mr-mise/commit/423ffffca7efd4e91b5e6eece7000da368c37a4a)) - MRDGH2821

### Style

- format files - ([19b9529](https://github.com/MRDGH2821/copier-mr-mise/commit/19b9529b3e19494f7c9a8b22cce0949dd874867d)) - MRDGH2821

---

## [0.9.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.8.0..v0.9.0) - 2026-08-26

### Bug Fixes

- fix commands - ([873f271](https://github.com/MRDGH2821/copier-mr-mise/commit/873f271fe0ebd1aeb8b250cb3d61eef0672f3b4d)) - MRDGH2821
- set typescript files kebab-case - ([e53a69b](https://github.com/MRDGH2821/copier-mr-mise/commit/e53a69b8b5cec94dd21f27848b823bc592494720)) - MRDGH2821

### Features

- add conventional commits ci - ([1c9eeb4](https://github.com/MRDGH2821/copier-mr-mise/commit/1c9eeb4476e8ea92883aaa246d32667ce87a1faf)) - MRDGH2821
- add claude related stuff - ([afbd694](https://github.com/MRDGH2821/copier-mr-mise/commit/afbd6940eb581f8d48bbed45afcc9c432ac050f9)) - MRDGH2821
- add tombi formatter hook - ([25daa3c](https://github.com/MRDGH2821/copier-mr-mise/commit/25daa3c42bfa52437a30dc5f6cff51758b887453)) - MRDGH2821

### Miscellaneous Chores

- update apm.lock.yaml - ([c9cd418](https://github.com/MRDGH2821/copier-mr-mise/commit/c9cd418298047f1c73d2b0d7d75a9d1cd03edfaf)) - MRDGH2821

### Ci

- **(cocogitto)** run conventional commit check on push and pull requests - ([59e226f](https://github.com/MRDGH2821/copier-mr-mise/commit/59e226f4cb8f260c13401d3fc582b8bc743ace49)) - MRDGH2821

---

## [0.8.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.7.0..v0.8.0) - 2026-08-25

### Features

- add cspell hook - ([34d7cca](https://github.com/MRDGH2821/copier-mr-mise/commit/34d7cca5651f5ff132e4712de3b33e5759e85d83)) - MRDGH2821

---

## [0.7.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.6.0..v0.7.0) - 2026-08-25

### Features

- add keep-sorted & config - ([5bf4d04](https://github.com/MRDGH2821/copier-mr-mise/commit/5bf4d04fde323a2d9f877e5e059c8c423f682d01)) - MRDGH2821

---

## [0.6.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.5.1..v0.6.0) - 2026-08-25

### Features

- **(treefmt)** add more formatters - ([8bf644f](https://github.com/MRDGH2821/copier-mr-mise/commit/8bf644f1d6eb02a826840b89f3016eb5665467f8)) - MRDGH2821

---

## [0.5.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.5.0..v0.5.1) - 2026-08-25

### Bug Fixes

- **(treefmt)** clean formatters config and sync template files - ([248fc84](https://github.com/MRDGH2821/copier-mr-mise/commit/248fc841430fbd4200ed0fbb009dd4e60a7c3c7e)) - MRDGH2821

---

## [0.5.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.4.4..v0.5.0) - 2026-08-24

### Features

- **(treefmt)** add config back - ([9648006](https://github.com/MRDGH2821/copier-mr-mise/commit/9648006b012aaae7ccdcaa838a662d70da85733f)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** sync template dictionary and ignore paths - ([636e6c3](https://github.com/MRDGH2821/copier-mr-mise/commit/636e6c3a031de83f65a4ea13360b65a136b8fc81)) - MRDGH2821

### Style

- format files - ([32e5cde](https://github.com/MRDGH2821/copier-mr-mise/commit/32e5cde47dc03c0ee4da6a3c418484aa8da5ed48)) - MRDGH2821

---

## [0.4.4](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.4.3..v0.4.4) - 2026-08-24

### Bug Fixes

- **(megalinter)** update pre-commands - ([4b006ac](https://github.com/MRDGH2821/copier-mr-mise/commit/4b006ac59e56701b5c8a83247a7f22685429f9c7)) - MRDGH2821
- **(megalinter)** exclude node_modules and apm_modules from kingfisher and fix treefmt config - ([3fe1187](https://github.com/MRDGH2821/copier-mr-mise/commit/3fe1187ca3d12db8cce01d68cc9de10b1ee08195)) - MRDGH2821
- **(megalinter)** exclude node_modules and apm_modules via kingfisher arguments - ([d130e94](https://github.com/MRDGH2821/copier-mr-mise/commit/d130e948749c35253f2e0b4cb958a9589751c964)) - MRDGH2821
- **(mise)** merge treefmt commands - ([ce0faac](https://github.com/MRDGH2821/copier-mr-mise/commit/ce0faace09ed45579df3a3156d5074cd29a135d9)) - MRDGH2821
- **(mise)** add missing tools - ([b681b54](https://github.com/MRDGH2821/copier-mr-mise/commit/b681b5409e143ce78ad786d7076dba7d8aa6a772)) - MRDGH2821
- **(treefmt)** run treefmt twice - ([df36d90](https://github.com/MRDGH2821/copier-mr-mise/commit/df36d906ac28fc163401d866c06bb88619723ff7)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update word list - ([88963ec](https://github.com/MRDGH2821/copier-mr-mise/commit/88963eca601fb4f8cd439ea486b2bab3e557559b)) - MRDGH2821
- **(hk)** update config version - ([5aca1c3](https://github.com/MRDGH2821/copier-mr-mise/commit/5aca1c346041129103881e92efc0d15d9ce4b670)) - MRDGH2821
- add bun post install command - ([c668503](https://github.com/MRDGH2821/copier-mr-mise/commit/c668503ad493618121b04b5ebb3a6a31993917e2)) - MRDGH2821

### Refactoring

- **(hk)** completely migrate formatters from treefmt - ([8395054](https://github.com/MRDGH2821/copier-mr-mise/commit/83950541b6301a7ae396120d2eb20daa489a5052)) - MRDGH2821

### Build

- **(mise)** add treefmt version - ([400dcb3](https://github.com/MRDGH2821/copier-mr-mise/commit/400dcb3082c8ee7e881708bb3fe64d648862e06c)) - MRDGH2821

### Ci

- **(github)** add permissions and disable credential persistence in mise-check - ([17963aa](https://github.com/MRDGH2821/copier-mr-mise/commit/17963aa6bea6c48d72fececa4eb2fe21ebb9768c)) - MRDGH2821
- **(mise)** use cache - ([8373f12](https://github.com/MRDGH2821/copier-mr-mise/commit/8373f12bb4f3a78a294bd408c28e06f1ee9796ed)) - MRDGH2821

---

## [0.4.3](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.4.2..v0.4.3) - 2026-08-24

### Ci

- **(mise)** rename job name - ([127eb98](https://github.com/MRDGH2821/copier-mr-mise/commit/127eb987b47455fed14c797330b4b53b75b4d265)) - MRDGH2821
- **(mise)** add concurrency control - ([172c9fd](https://github.com/MRDGH2821/copier-mr-mise/commit/172c9fd9aeeee12eb86d1962dcb4b292f61afb9b)) - MRDGH2821

---

## [0.4.2](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.4.1..v0.4.2) - 2026-08-24

### Bug Fixes

- **(mise)** add prepare command - ([ea5f868](https://github.com/MRDGH2821/copier-mr-mise/commit/ea5f8686565ab7c121a3b5861bd949ec6f069111)) - MRDGH2821

---

## [0.4.1](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.4.0..v0.4.1) - 2026-08-24

### Bug Fixes

- run correct command - ([85aac61](https://github.com/MRDGH2821/copier-mr-mise/commit/85aac616cb2be7eaf49a85295eddd9f4355540f9)) - MRDGH2821

---

## [0.4.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.3.0..v0.4.0) - 2026-08-24

### Bug Fixes

- **(megalinter)** add pre commands - ([cd16f32](https://github.com/MRDGH2821/copier-mr-mise/commit/cd16f32edcb106b5ce1323f898bdacfa74042d24)) - MRDGH2821

### Features

- add treefmt ci - ([7fc9858](https://github.com/MRDGH2821/copier-mr-mise/commit/7fc985825929eb9c04cffd98610073d9c1256c88)) - MRDGH2821
- mirror changes from root - ([b23ab56](https://github.com/MRDGH2821/copier-mr-mise/commit/b23ab569c741ff2779580f13c54337b6aeb30feb)) - MRDGH2821

### Build

- **(mise)** add tasks - ([d5f334a](https://github.com/MRDGH2821/copier-mr-mise/commit/d5f334ada642c5b03ad7bfec797a4e6c81004801)) - MRDGH2821
- **(mise)** add typos - ([43e8eb5](https://github.com/MRDGH2821/copier-mr-mise/commit/43e8eb56dbe6cab8ffc7682e3bfa0e39c3157ccd)) - MRDGH2821

### Ci

- **(treefmt)** use mise instead of nix - ([9046557](https://github.com/MRDGH2821/copier-mr-mise/commit/90465575564fa23d1e866c87d6c6e12d6159b25c)) - MRDGH2821

---

## [0.3.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.2.0..v0.3.0) - 2026-08-18

### Bug Fixes

- **(megalinter)** allow zizmor to access github token - ([ceca1e7](https://github.com/MRDGH2821/copier-mr-mise/commit/ceca1e7195c567a22a1dafd363c6eb970f811d56)) - MRDGH2821
- **(pre-commit)** align YAML fixers on double quotes - ([aa8e09b](https://github.com/MRDGH2821/copier-mr-mise/commit/aa8e09b00c3f8b7d2c7e18621327ec39df2520a5)) - MRDGH2821

### Features

- **(treefmt)** add pkl formatter - ([2f4cc9d](https://github.com/MRDGH2821/copier-mr-mise/commit/2f4cc9dde2201cd1770fc1d76152e23684440e0c)) - MRDGH2821
- update config & hooks - ([772a060](https://github.com/MRDGH2821/copier-mr-mise/commit/772a060572ac0abc1f60717e4d782f8f24750a5b)) - MRDGH2821
- add yamllint config - ([d21f592](https://github.com/MRDGH2821/copier-mr-mise/commit/d21f5921aed92f7211facaeb0fd0a1b6409070f0)) - MRDGH2821
- add ls lint hook - ([6a2d6e1](https://github.com/MRDGH2821/copier-mr-mise/commit/6a2d6e12c1e7c7165dc6241362fdbc3efc531bcf)) - MRDGH2821

### Miscellaneous Chores

- add full link to skills - ([6ccba0b](https://github.com/MRDGH2821/copier-mr-mise/commit/6ccba0bd0d3c3963827a32063ac764de324915be)) - MRDGH2821
- apply linter fixes - ([46791a7](https://github.com/MRDGH2821/copier-mr-mise/commit/46791a709fa7421bb9e468b15a4449c51641b651)) - MRDGH2821
- simplify config - ([ef20efb](https://github.com/MRDGH2821/copier-mr-mise/commit/ef20efb8a4efc7007bde155cd74b9e4a8f2a9855)) - MRDGH2821
- update word list - ([0c89d6e](https://github.com/MRDGH2821/copier-mr-mise/commit/0c89d6e949ac5a6e7ab32334c287404c29601a09)) - MRDGH2821

### Style

- format files - ([19870d5](https://github.com/MRDGH2821/copier-mr-mise/commit/19870d59fff608eb95bbcb6ff5a6409fdb40c18d)) - MRDGH2821
- format files - ([9ddcff3](https://github.com/MRDGH2821/copier-mr-mise/commit/9ddcff3f39b24f4c16d44b2a15636067207aa0d9)) - MRDGH2821

### Ci

- update versions - ([3768eea](https://github.com/MRDGH2821/copier-mr-mise/commit/3768eeabcc0b19e0ff79ce23bf36f1831d9f0e48)) - MRDGH2821

---

## [0.2.0](https://github.com/MRDGH2821/copier-mr-mise/compare/v0.1.0..v0.2.0) - 2026-08-18

### Features

- update agents.md - ([657e556](https://github.com/MRDGH2821/copier-mr-mise/commit/657e55680a908fcb1d463ecd2eed5ed1d9d3832a)) - MRDGH2821

---

## [0.1.0] - 2026-08-18

### Bug Fixes

- **(pre-commit)** use correct cocogitto builtin - ([3583e6f](https://github.com/MRDGH2821/copier-mr-mise/commit/3583e6f7aca7eccba9294eb65f83d175806e20a1)) - MRDGH2821
- fix toml schema syntax - ([3bf5efe](https://github.com/MRDGH2821/copier-mr-mise/commit/3bf5efe37f47004fffcebb26b62288170a042676)) - MRDGH2821

### Documentation

- add ai logs - ([9c965df](https://github.com/MRDGH2821/copier-mr-mise/commit/9c965df44fee88365da1a1cdd5362230998ae340)) - MRDGH2821

### Features

- add mise.toml - ([1d87837](https://github.com/MRDGH2821/copier-mr-mise/commit/1d8783744ef4b1cc21e685009c17551e96b717b9)) - MRDGH2821
- add configs - ([cc8836a](https://github.com/MRDGH2821/copier-mr-mise/commit/cc8836a6d2563433042a09a3edc067c3d92b9e9c)) - MRDGH2821
- update mcp server list - ([6bd9b22](https://github.com/MRDGH2821/copier-mr-mise/commit/6bd9b22fa1b84e26eb477197411a6c75d2cf5a1b)) - MRDGH2821
- update hooks & packages - ([b322f2f](https://github.com/MRDGH2821/copier-mr-mise/commit/b322f2f538a3b10987057f0f5b8bcfcd094eb9a5)) - MRDGH2821

### Miscellaneous Chores

- **(cspell)** update config - ([eccefef](https://github.com/MRDGH2821/copier-mr-mise/commit/eccefef1b773ce977d97915b59f8c0e75fd256e9)) - MRDGH2821
- **(cspell)** update word list - ([45f1886](https://github.com/MRDGH2821/copier-mr-mise/commit/45f1886f340c1a346f974d8ae6dfe9a89af98063)) - MRDGH2821
- **(cspell)** update word list - ([33ed30c](https://github.com/MRDGH2821/copier-mr-mise/commit/33ed30c42a156202f96d87fff5fbf84a0ef0efb2)) - MRDGH2821
- **(mise)** wire hk install via mise - ([cfeea03](https://github.com/MRDGH2821/copier-mr-mise/commit/cfeea03755f8c08a0eed43f4de55728cd40930cf)) - MRDGH2821
- **(mise)** add packages & more - ([862a94e](https://github.com/MRDGH2821/copier-mr-mise/commit/862a94e519916fac9fecc534b94cd5234fd26270)) - MRDGH2821
- initial commit - ([5a0f91e](https://github.com/MRDGH2821/copier-mr-mise/commit/5a0f91e5dc45c9b959edec8a2651569ddfbb3f9e)) - MRDGH2821
- remove .envrc - ([7cb8c44](https://github.com/MRDGH2821/copier-mr-mise/commit/7cb8c44b05b6c6f5c7c7584d93aabc2adcdfe078)) - MRDGH2821
- update ignore list - ([e3b1a5d](https://github.com/MRDGH2821/copier-mr-mise/commit/e3b1a5da680389b107920165e690e063487fa15b)) - MRDGH2821
- add lock files - ([822a451](https://github.com/MRDGH2821/copier-mr-mise/commit/822a4513b6229fb0b27c1d86b0e6e11cd58798bf)) - MRDGH2821
- add prettier plugin - ([af82e29](https://github.com/MRDGH2821/copier-mr-mise/commit/af82e299bd20ad2188f6db4b36ca986b3e385fc6)) - MRDGH2821
- add treefmt config - ([3601ec6](https://github.com/MRDGH2821/copier-mr-mise/commit/3601ec60c25b55c00cbc51ffd0b241ed2491de26)) - MRDGH2821
- delete .envrc - ([12834ac](https://github.com/MRDGH2821/copier-mr-mise/commit/12834ac210e0ddfa81c1deeb83026ba0fb36a3e4)) - MRDGH2821
- fix config - ([d3a8354](https://github.com/MRDGH2821/copier-mr-mise/commit/d3a8354d0304005e4a72581a9fce9d70aee51df8)) - MRDGH2821
- remove typos config - ([b06e25a](https://github.com/MRDGH2821/copier-mr-mise/commit/b06e25af19221c24ffbea1472a7dd8bf7e838ea6)) - MRDGH2821
- sync config with root - ([087180b](https://github.com/MRDGH2821/copier-mr-mise/commit/087180b9cc5712d95b17aa13db0cd12aa01b65ad)) - MRDGH2821

### Refactoring

- add cspell check as task - ([12eee2d](https://github.com/MRDGH2821/copier-mr-mise/commit/12eee2d6715fab334ed42678b7b8468b44d8c741)) - MRDGH2821

### Style

- format file - ([593f48f](https://github.com/MRDGH2821/copier-mr-mise/commit/593f48f6f2a2539c4fd692f6638e551e03d21915)) - MRDGH2821
- format files - ([a7ad8b5](https://github.com/MRDGH2821/copier-mr-mise/commit/a7ad8b5880e1d99013fc6bcce592e11071ae311b)) - MRDGH2821

### Build

- add prettier - ([53aeae4](https://github.com/MRDGH2821/copier-mr-mise/commit/53aeae45ae422ec6201a3c590bed1d5680283921)) - MRDGH2821

<!-- generated by git-cliff -->
