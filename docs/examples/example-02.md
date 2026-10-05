# Example 02 — Package a Linux build

## Goal

Produce a local Electron Forge package for Linux x64 without code signing. The result is **unsigned community packaging** for this fork — not an official Proton AG release.

## Prerequisites

- Completed [Example 01](example-01.md) (`yarn install` succeeded)
- Linux host (packaging `linux` makers from Linux is the supported path here)

## Commands

```bash
cd /path/to/proton-mail-linux
eval "$(fnm env)" && fnm use 24.18.0

cd applications/inbox-desktop
SKIP_CODESIGN=true yarn package --platform=linux --arch=x64
```

List outputs:

```bash
ls -lah out/
```

Optional makers (`.deb` / `.rpm` / `.zip`):

```bash
SKIP_CODESIGN=true yarn make --platform=linux --arch=x64
```

## Expected result

- `out/` contains a packaged Electron app directory for Linux x64.
- No Apple notarization or Windows Authenticode credentials are required when `SKIP_CODESIGN=true`.

## Notes

- Do not treat GitHub Release zips from this repository as vendor-signed Proton binaries.
- Signing for distribution is out of scope for this example.
- Running the packaged app still needs network + Proton login for mail.
