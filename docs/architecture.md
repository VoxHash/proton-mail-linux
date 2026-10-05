# Architecture

## Monorepo

This repository is a fork of Proton’s **WebClients** Yarn monorepo:

- `applications/*` — product apps (Mail, Calendar, Drive, Pass, …) plus **inbox-desktop**
- `packages/*` — shared `@proton/*` libraries
- `applications/inbox-desktop` — Electron Forge app (`proton-inbox-desktop`)

Upstream has been migrating tooling (including pnpm on newer `main`). This fork documents the **Yarn 4.18** public install path that works without private vendor code.

## Desktop shell

```text
Electron main (index.ts)
  ├─ createTray()          # StatusNotifier tray (Linux/Windows)
  ├─ viewCreationAppStartup()
  │    ├─ BrowserWindow + WebContentsViews (mail/calendar/account)
  │    └─ close handler → hide-to-tray unless quitting / update
  └─ settingsStore          # closeToTray, startMinimized, …
```

Web content is Proton’s hosted clients (or local SSO hosts in full Proton engineer setups). The desktop app owns OS integration: menus, updates, deep links, and tray.

## Fork delta

Relative to stock WebClients `main` at fork time, this project adds:

1. Tray module + tests
2. Menu toggles for close-to-tray / start-minimized
3. Public workspace layout excluding Docs editor vendor deps
4. VoxHash documentation kit
