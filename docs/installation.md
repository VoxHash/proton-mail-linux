# Installation

## Clone

```bash
git clone https://github.com/VoxHash/proton-mail-linux.git
cd proton-mail-linux
```

## Node and Yarn

```bash
# Example with fnm
fnm install 24.18.0
fnm use 24.18.0

corepack enable
corepack prepare yarn@4.18.0 --activate
```

The repo pins Yarn via `packageManager: yarn@4.18.0` and ships `.yarn/releases/yarn-4.18.0.cjs`.

## Install dependencies

```bash
yarn install
```

### Why workspaces are narrowed

Upstream Proton Docs uses proprietary `@rowsncolumns/*` packages under `vendor/`, which are **not** in the public GitHub tree. A full `applications/*` workspace list also pulls apps that are unnecessary for the Mail desktop shell and can trip private registry scopes.

This fork’s root `package.json` `workspaces` are limited to:

- `applications/inbox-desktop`
- `packages/*`
- `packages/wasm/*`

`.yarnrc.yml` uses the public Yarn registry (`npmMinimalAgeGate: 0`) so community clones are not blocked on `nexus.protontech.ch`.

## Focused workspace (optional)

After a full install you can work mainly in the desktop app:

```bash
yarn workspace proton-inbox-desktop check
yarn workspace proton-inbox-desktop test
yarn workspace proton-inbox-desktop start
```

## Linux packages (unsigned community builds)

From `applications/inbox-desktop`:

```bash
SKIP_CODESIGN=true yarn package --platform=linux --arch=x64
# or makers:
SKIP_CODESIGN=true yarn make --platform=linux --arch=x64
```

These Forge outputs (and any GitHub Release zip published from them) are **unsigned community packaging** maintained by VoxHash Technologies. They are **not** official Proton AG binaries and are not distributed through proton.me.

Makers configured: `@electron-forge/maker-deb`, `maker-rpm`, `maker-zip`.

Snap helper (optional): `yarn make:snap` (requires snapcraft tooling).

## Secrets

No Proton API secrets are required for install or unit tests. Signing env vars in `.env.default` are only for macOS/Windows release packaging.
