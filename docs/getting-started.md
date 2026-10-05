# Getting started

## What you need

1. Node.js **^24.18.0** (fnm/nvm/asdf recommended)
2. Yarn **4.18.0** via Corepack (`packageManager` field)
3. A Linux desktop with a StatusNotifier tray host (for tray UI)
4. A Proton account to sign in when running the app
5. Several GB free disk for monorepo `node_modules`

## Validate the toolchain

```bash
node -v    # expect v24.18.x or newer matching ^24.18.0
corepack enable
corepack prepare yarn@4.18.0 --activate
yarn -v    # expect 4.18.0
```

## Install

```bash
git clone https://github.com/VoxHash/proton-mail-linux.git
cd proton-mail-linux
yarn install
```

`applications/docs-editor` is intentionally omitted from Yarn workspaces because the `@rowsncolumns/*` vendor tree is not public.

## Verify desktop tests

```bash
yarn workspace proton-inbox-desktop test
```

## Run the app

```bash
yarn workspace proton-inbox-desktop start
```

Sign in with your Proton account in the Electron window. Close the window to hide to tray (default); use the tray Quit item or the app menu Quit to exit.

## Next

- [Quick start](quick-start.md)
- [Troubleshooting](troubleshooting.md) if install fails
