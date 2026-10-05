# Roadmap

Current inbox-desktop version: **1.15.0**.

This fork tracks [ProtonMail/WebClients](https://github.com/ProtonMail/WebClients) and focuses on a tray-friendly Proton Mail desktop experience on Linux, plus a clear public documentation kit.

## Done

- [x] System tray for Proton Mail desktop (Linux/Windows StatusNotifier)
- [x] Close-to-tray and start-minimized settings in the app menu
- [x] Cherry-pick tray work onto current `main` and bump to 1.15.0
- [x] Public `yarn install` path that excludes proprietary Docs editor vendor packages
- [x] Standardized documentation kit and repository hygiene

## Near term

- [ ] Publish CI-built Linux `.deb` / `.rpm` / `.zip` artifacts on GitHub Releases
- [ ] Document tray behaviour per major desktop environment (KDE Plasma, GNOME + AppIndicator, Cosmic, etc.)
- [ ] Keep pace with upstream inbox-desktop Electron / Forge upgrades
- [ ] Optional: sync selectively with upstream after their pnpm migration without breaking this fork’s Yarn public install

## Later

- [ ] Flatpak or AppImage packaging notes for distro-agnostic installs
- [ ] Automated smoke test for tray IPC (headless or xvfb) in CI
- [ ] Evaluate whether a thinner “inbox-desktop-only” publish layout reduces clone size

## Out of scope

- Rebuilding Proton’s private `@rowsncolumns/*` Docs spreadsheet stack
- Official Proton branding / notarized release channels (use Proton’s builds for that)
- Guaranteeing tray icons on every Linux DE without a StatusNotifier host
