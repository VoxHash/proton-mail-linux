# proton-mail-linux

[![License: GPL-3.0](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE) [![Release](https://img.shields.io/github/v/release/VoxHash/proton-mail-linux)](https://github.com/VoxHash/proton-mail-linux/releases) [![Issues](https://img.shields.io/github/issues/VoxHash/proton-mail-linux)](https://github.com/VoxHash/proton-mail-linux/issues)

Proton Mail desktop client for Linux (and Windows), maintained by **VoxHash Technologies** as a fork of [ProtonMail/WebClients](https://github.com/ProtonMail/WebClients).

This fork focuses on **`applications/inbox-desktop`** (Electron) with a **system tray**: close-to-tray, start minimized, and tray actions for Mail / Calendar / Compose — matching the tray experience Proton Pass and Proton VPN already offer on Linux.

Current desktop app version: **1.15.0**.

## Features

- Proton Mail + Calendar desktop shell (Electron Forge), based on upstream inbox-desktop
- Linux system tray (StatusNotifier) with Show/Hide, Mail, Calendar, Compose, Quit
- Close-to-tray and start-minimized toggles in the application menu (Linux/Windows)
- Deb / RPM / ZIP packaging targets via Electron Forge
- Full WebClients monorepo retained for shared `@proton/*` packages

### Community packaging (not official Proton)

GitHub Release assets such as `Proton-Mail-linux-x64-*.zip` are **unsigned community packages** built from this fork with `SKIP_CODESIGN=true`. They are **not** an official Proton release channel, are **not** signed or notarized by Proton AG, and are **not** distributed via proton.me. Prefer Proton’s own Linux builds if you need vendor-signed binaries. This fork exists for tray behaviour and a public-install path.

## Requirements

| Dependency     | Notes                                                            |
| -------------- | ---------------------------------------------------------------- |
| Node.js        | **^24.18.0** (see `package.json` `engines`)                      |
| Yarn           | **4.18.0** (Corepack / `.yarn/releases`)                         |
| Linux desktop  | Tray needs a StatusNotifier host (KDE, GNOME+AppIndicator, etc.) |
| Proton account | Required to sign in and use Mail/Calendar at runtime             |
| Disk / RAM     | Full monorepo install is large (multi‑GB `node_modules`)         |

### Public-build note

Proton Docs spreadsheet packages (`@rowsncolumns/*`) live in a private `vendor/` tree that is **not** published on GitHub. This fork’s root `package.json` workspaces include **`applications/inbox-desktop`**, **`packages/*`**, and **`packages/wasm/*`** only, so a public clone can install and build the desktop shell without private Docs editor vendor code or Proton’s internal npm scopes.

`.yarnrc.yml` in this fork points at the public Yarn registry (Proton Nexus scopes are removed) so installs do not hang on unreachable private hosts.

## Quick start (Linux)

```bash
git clone https://github.com/VoxHash/proton-mail-linux.git
cd proton-mail-linux

# Node 24.18+ and Yarn 4.18
corepack enable
corepack prepare yarn@4.18.0 --activate

yarn install

# Unit tests for the desktop app (including tray)
yarn workspace proton-inbox-desktop test

# Dev run (loads Proton web clients; needs network + Proton login)
yarn workspace proton-inbox-desktop start
```

Package a Linux build (**unsigned community package**, not official Proton):

```bash
cd applications/inbox-desktop
SKIP_CODESIGN=true yarn package --platform=linux --arch=x64
```

## Continuous integration

This fork runs GitHub Actions on `push` / `pull_request` to `main` (see [`.github/workflows/ci.yml`](.github/workflows/ci.yml)): Node **24**, public `yarn install`, then `yarn workspace proton-inbox-desktop test`. Packaging and GUI smoke tests are local-only.

## Configuration

Copy defaults and override as needed:

```bash
cp applications/inbox-desktop/.env.default applications/inbox-desktop/.env
```

| Variable | Purpose |
| --- | --- |
| `NODE_ENV` | `production` / development |
| `RELEASE` | `production` or `beta` channel |
| `BASE_LOCAL_URL` | Web client base used in local SSO / dev (`proton.dev:443` by default) |
| `SKIP_CODESIGN` | Set `true` for local Linux packages without Apple/Windows signing |
| `APPLE_ID` / `APPLE_PASSWORD` / `APPLE_TEAM_ID` | macOS notarization only |
| `WINDOWS_PACKAGE_SIGNING` | Windows Authenticode (`yes` / `no`) |

Runtime mail data uses your Proton credentials in the app UI — there is no API token env var for day-to-day use.

## Documentation

| Doc                                        | Description                           |
| ------------------------------------------ | ------------------------------------- |
| [Getting started](docs/getting-started.md) | Prerequisites and first install       |
| [Quick start](docs/quick-start.md)         | Shortest path to tray-enabled desktop |
| [Installation](docs/installation.md)       | Platform install details              |
| [Configuration](docs/configuration.md)     | Env vars and tray settings            |
| [Usage](docs/usage.md)                     | Tray and menu behaviour               |
| [CLI](docs/cli.md)                         | Yarn workspace scripts                |
| [API](docs/api.md)                         | Desktop IPC / settings surface        |
| [Architecture](docs/architecture.md)       | How inbox-desktop fits the monorepo   |
| [Troubleshooting](docs/troubleshooting.md) | Install and tray failures             |
| [FAQ](docs/faq.md)                         | Frequent questions                    |

## Examples

- [Example 01 — Install and run tray unit tests](docs/examples/example-01.md)
- [Example 02 — Package a Linux build](docs/examples/example-02.md)

## Roadmap

See [ROADMAP.md](ROADMAP.md).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Security

See [SECURITY.md](SECURITY.md). Report vulnerabilities to contact@voxhash.dev.

## Support

See [SUPPORT.md](SUPPORT.md).

## Upstream

This repository tracks [ProtonMail/WebClients](https://github.com/ProtonMail/WebClients). Upstream license is **GPL-3.0**. Tray and documentation changes in this fork are likewise GPL-3.0.

## License

[GPL-3.0](LICENSE) — same as upstream Proton WebClients.
