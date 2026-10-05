# API

This project is a desktop shell, not a public HTTP API. Useful surfaces for contributors:

## Settings store

`applications/inbox-desktop/src/store/settingsStore.ts`

Notable keys introduced for tray:

- `closeToTray` — when not `false`, window close hides to tray
- `startMinimized` — when true, initial `show()` is skipped after Mail loads

## Tray module

`applications/inbox-desktop/src/utils/tray/`

| Export                                                | Role                                         |
| ----------------------------------------------------- | -------------------------------------------- |
| `createTray` / tray helpers in `tray.ts`              | Creates `Tray`, context menu, click handlers |
| `isAppQuitting` / `setAppQuitting` (`appQuitting.ts`) | Distinguishes real quit from hide-to-tray    |

## Window close

`applications/inbox-desktop/src/utils/view/windowClose.ts` and `viewManagement.ts` cooperate:

- On `close`, if not quitting and update not forcing exit, call platform exit helpers that hide instead of destroying the app when close-to-tray is on.

## IPC / preload

Renderer preload: `applications/inbox-desktop/src/preload.ts`. Host updates and desktop features use Electron IPC already present upstream; tray itself is main-process only.
