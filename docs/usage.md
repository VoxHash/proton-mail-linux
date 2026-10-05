# Usage

## Launch

```bash
yarn workspace proton-inbox-desktop start
```

Or run a packaged binary from `applications/inbox-desktop/out/` after `yarn package`.

## System tray

On Linux/Windows the app creates a tray icon after startup.

| Action      | Behaviour                                                      |
| ----------- | -------------------------------------------------------------- |
| Show / Hide | Toggle main window visibility (hides from taskbar when hidden) |
| Mail        | Focus Mail view                                                |
| Calendar    | Focus Calendar view                                            |
| Compose     | Open a blank `mailto:` compose flow                            |
| Quit        | Sets quit flag and exits the process                           |

## Close behaviour

- With **Close to tray** enabled (default): closing the window hides it; the process stays in the tray.
- With **Close to tray** disabled: close follows the previous Windows/Linux exit path.
- Downloaded updates may still allow a real quit on close (upstream update behaviour).

## Start minimized

Enable **Start minimized** in the app menu to keep the window hidden until you open it from the tray.

## Proton Mail / Calendar content

The shell loads Proton’s web clients (production hosts unless you configure local SSO). Network access and a valid Proton login are required for real mail data.
