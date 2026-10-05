# Troubleshooting

## `Workspace not found (@rowsncolumns/…)`

**Cause:** Broader `applications/*` workspaces include `docs-editor` without private `vendor/rowsncolumns`.

**Fix:** Use this fork’s root `package.json` workspaces (`inbox-desktop` + `packages/*` only).

## `The engine "node" is incompatible`

**Cause:** Node older than `^24.18.0`.

**Fix:**

```bash
fnm install 24.18.0 && fnm use 24.18.0
# or equivalent nvm/asdf install
```

## `yarn: command not found`

```bash
corepack enable
corepack prepare yarn@4.18.0 --activate
```

Or run `node .yarn/releases/yarn-4.18.0.cjs install`.

## Tray icon missing

- Confirm a StatusNotifier host is running.
    - **KDE Plasma**: native StatusNotifier (`org.kde.StatusNotifierWatcher`); no extra extension.
    - **GNOME**: install and enable an AppIndicator / StatusNotifier shell extension (distro package or [AppIndicator Support](https://extensions.gnome.org/extension/615/appindicator-support/)).
- Check that the process is still running after closing the window (close-to-tray).
- Look at Electron logs under `~/.config/Proton Mail/logs/` (Linux).

## App opens then blank / cannot sign in

- Need network access to Proton hosts.
- Corporate TLS interception can break certificate pinning (`keyPinning`).
- Local SSO (`BASE_LOCAL_URL=proton.dev:443`) is for Proton’s internal multi-app setup, not a typical end-user laptop.

## Package / make fails on macOS signing vars

For Linux-only local builds:

```bash
SKIP_CODESIGN=true yarn workspace proton-inbox-desktop package --platform=linux --arch=x64
```

## Disk space

A full monorepo `yarn install` can consume many GB. Free space on the filesystem hosting the clone before installing.
