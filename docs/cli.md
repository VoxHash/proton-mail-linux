# CLI

All commands assume the repository root unless noted.

## Monorepo

| Command                                        | Description                               |
| ---------------------------------------------- | ----------------------------------------- |
| `yarn install`                                 | Install workspaces (docs-editor excluded) |
| `yarn workspace proton-inbox-desktop <script>` | Run a script in the desktop app           |

## `proton-inbox-desktop` scripts

| Command                                          | Description                           |
| ------------------------------------------------ | ------------------------------------- |
| `yarn workspace proton-inbox-desktop start`      | Electron Forge dev start              |
| `yarn workspace proton-inbox-desktop test`       | Jest unit tests (`--runInBand`)       |
| `yarn workspace proton-inbox-desktop check`      | Format + lint + types                 |
| `yarn workspace proton-inbox-desktop package`    | Package with Electron Forge           |
| `yarn workspace proton-inbox-desktop make`       | Run configured makers (deb/rpm/zip/…) |
| `yarn workspace proton-inbox-desktop make:snap`  | Linux snap-oriented make path         |
| `yarn workspace proton-inbox-desktop start:snap` | Dev start with `IS_SNAP=1`            |

## Useful env prefixes

```bash
SKIP_CODESIGN=true yarn workspace proton-inbox-desktop package --platform=linux --arch=x64
RELEASE=beta yarn workspace proton-inbox-desktop make
```
