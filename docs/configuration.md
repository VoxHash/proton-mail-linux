# Configuration

## Environment files

Defaults live in `applications/inbox-desktop/.env.default`. For local overrides:

```bash
cp applications/inbox-desktop/.env.default applications/inbox-desktop/.env
```

| Variable                  | Default          | Purpose                                       |
| ------------------------- | ---------------- | --------------------------------------------- |
| `NODE_ENV`                | `production`     | Node environment                              |
| `RELEASE`                 | `production`     | `production` or `beta` channel metadata       |
| `BASE_LOCAL_URL`          | `proton.dev:443` | Base host for local web SSO / dev             |
| `SKIP_CODESIGN`           | unset            | Set `true` to skip macOS/Windows code signing |
| `APPLE_ID`                | empty            | Apple notarization                            |
| `APPLE_PASSWORD`          | empty            | Apple notarization                            |
| `APPLE_TEAM_ID`           | empty            | Apple notarization                            |
| `WINDOWS_PACKAGE_SIGNING` | `yes`            | Set `no` to skip Windows Authenticode         |
| `PLAYWRIGHT_TEST`         | unset            | Used by desktop E2E packaging path            |
| `IS_SNAP`                 | unset            | Snap packaging mode                           |

## In-app tray settings

Stored via Electron `electron-store` (`settingsStore`):

| Setting          | Default               | Effect                                         |
| ---------------- | --------------------- | ---------------------------------------------- |
| `closeToTray`    | enabled (`!== false`) | Window close hides to tray instead of quitting |
| `startMinimized` | `false`               | Skip showing the main window on cold start     |

Toggle from the application menu on Linux/Windows (not shown on macOS).

## Runtime authentication

Sign-in uses Proton’s account UI inside the Electron window. There is no supported `PROTON_USER` / `PROTON_PASSWORD` env shortcut for automation in this fork.
