# Changelog

All notable changes to this fork are documented here.

## [1.15.0] — 2026-10-05

### Added

- Proton Mail desktop **system tray** for Linux/Windows (`applications/inbox-desktop/src/utils/tray/`) with Show/Hide, Mail, Calendar, Compose, and Quit ([`92cd201b84`](https://github.com/VoxHash/proton-mail-linux/commit/92cd201b84), [`e50bd24933`](https://github.com/VoxHash/proton-mail-linux/commit/e50bd24933)).
- **Close to tray** and **start minimized** toggles in the application menu (non-macOS).
- Standardized documentation kit (README, CONTRIBUTING, ROADMAP, SECURITY, SUPPORT, CODE_OF_CONDUCT, `.github` templates, and `docs/`).

### Changed

- Bumped `proton-inbox-desktop` version to **1.15.0**.
- Root Yarn workspaces narrowed to `applications/inbox-desktop` + `packages/*` + `packages/wasm/*` so public clones can `yarn install` without Proton’s private `@rowsncolumns/*` packages or unused apps.
- `.yarnrc.yml` uses the public Yarn registry (private Nexus scopes removed; `npmMinimalAgeGate: 0`) for community installs.
- Jest config for inbox-desktop is `jest.config.cjs` so unit tests run without a hoisted `ts-node`.
- Expanded `.gitignore` for Electron Forge `out/`, local `.env`, and common IDE/log artifacts.

### Fixed

- Window close on Linux/Windows can hide to tray instead of quitting when close-to-tray is enabled; quitting via tray/menu sets an explicit quit flag.

### Validation (2026-10-05)

- `yarn install` succeeded on Node **v24.18.0** / Yarn **4.18.0** with narrowed workspaces + public registry.
- `yarn workspace proton-inbox-desktop test` — **36** suites / **385** tests passed (includes tray suites).
- `SKIP_CODESIGN=true yarn package --platform=linux --arch=x64` produced `Proton Mail-linux-x64`.
- Full GUI sign-in still requires a Proton account and network access (not automated here).

## Upstream

This repository also carries history from [ProtonMail/WebClients](https://github.com/ProtonMail/WebClients). See upstream release notes for web client changes unrelated to this fork’s tray packaging.
