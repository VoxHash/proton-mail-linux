# Contributing to proton-mail-linux

Thanks for helping improve Proton Mail desktop on Linux.

## How to contribute

1. Fork https://github.com/VoxHash/proton-mail-linux
2. Create a focused branch (`fix/tray-icon`, `docs/install-path`, …)
3. Install and test locally (see [docs/installation.md](docs/installation.md))
4. Open a pull request against `main` with a clear summary and test notes

## Development setup

```bash
git clone https://github.com/VoxHash/proton-mail-linux.git
cd proton-mail-linux
corepack enable
corepack prepare yarn@4.18.0 --activate
# Requires Node.js ^24.18.0
yarn install
yarn workspace proton-inbox-desktop test
```

Keep root workspaces limited to `applications/inbox-desktop` and `packages/*` unless you have Proton’s private `@rowsncolumns/*` vendor packages and internal npm registry access.

## Coding guidelines

- Keep changes minimal and scoped to the reported issue
- Prefer Electron APIs that work on Linux StatusNotifier trays
- Do not commit `node_modules`, build `out/`, IDE user files, or secrets
- Use conventional commit messages (`fix:`, `docs:`, `feat:`, `chore:`)
- Update `CHANGELOG.md` and docs when behaviour or install steps change

## Continuous integration

Pushes and pull requests to `main` run [`.github/workflows/ci.yml`](.github/workflows/ci.yml): Node 24, public-registry `yarn install`, then `yarn workspace proton-inbox-desktop test`. Keep changes compatible with that public workspace set (no private Nexus / `@rowsncolumns` requirements).

## Pull requests

- Describe motivation, approach, and how you tested (distro, desktop environment, Node version)
- Link related issues
- Keep PRs small; separate unrelated refactors

## Conduct and security

- Follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- Report vulnerabilities privately via [SECURITY.md](SECURITY.md)

## Questions

Open a GitHub Issue or email contact@voxhash.dev.
