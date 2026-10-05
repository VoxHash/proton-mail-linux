# Quick start

End-to-end path that installs the monorepo and exercises the tray-enabled desktop app.

```bash
git clone https://github.com/VoxHash/proton-mail-linux.git
cd proton-mail-linux

# Node ^24.18.0 required
corepack enable
corepack prepare yarn@4.18.0 --activate

yarn install
yarn workspace proton-inbox-desktop test
yarn workspace proton-inbox-desktop start
```

Optional local Linux package (**unsigned community packaging**, not official Proton):

```bash
cd applications/inbox-desktop
SKIP_CODESIGN=true yarn package --platform=linux --arch=x64
```

Artifacts appear under `applications/inbox-desktop/out/`.

Tray settings (after first launch): application menu → **Close to tray** / **Start minimized**.
