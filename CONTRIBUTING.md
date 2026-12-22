# Contributing to the Acuo profile

1. Install [mise](https://mise.jdx.dev/), review `mise.toml`, then run `mise trust` and `mise install`.
2. Create a branch from `main` and a separate worktree under `.worktrees/`. Install dependencies with `mise run install`. Install the hooks with `lefthook install`.
3. Edit [the public profile](profile/README.md). Give each image descriptive alt text and keep the artwork in the same directory.
4. Run `mise run check` before pushing and `mise run ci` to render the profile and run the full checks. Run `mise run security` for Semgrep and the dependency audit.
5. Open a pull request against `main`. Check the rendered Markdown on GitHub at both narrow and wide widths. Squash merge after independent review and a passing Profile check.

We reject broken links, private details, unsupported research claims, and changes that misrepresent the products.
