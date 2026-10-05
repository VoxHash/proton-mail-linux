# FAQ

## Is this the official Proton Mail Linux app?

No. It is a **VoxHash Technologies** fork of Proton’s open-source WebClients / inbox-desktop sources, with tray behaviour and public-install docs. For official builds, use Proton’s releases from proton.me.

## Is the GitHub Release zip an official Proton package?

No. Assets such as `Proton-Mail-linux-x64-*.zip` are **unsigned community packages** from this fork (`SKIP_CODESIGN=true` Electron Forge output). They are not signed, notarized, or published by Proton AG, and they are not the same channel as Proton’s own `.deb` / `.rpm` downloads.

## Why keep the whole monorepo?

`proton-inbox-desktop` depends on workspace packages such as `@proton/shared`. Shipping only the Electron app would still require those packages or a large publish rewrite.

## Can I build Proton Docs / other web apps from this fork?

Not with the default public workspaces. This fork installs `inbox-desktop` + shared `packages/*` only. Re-adding other apps may require Proton’s private `@rowsncolumns/*` vendor sources and Nexus npm scopes.

## Do I need Proton credentials to run tests?

Unit tests (`yarn workspace proton-inbox-desktop test`) do not require a Proton login. Running the GUI and reading mail does.

## Does close-to-tray work on macOS?

Tray menu toggles are Linux/Windows-oriented (`isMac` skips those settings). macOS continues to use the usual hide-on-close behaviour from upstream.

## What license applies?

**GPL-3.0**, same as upstream WebClients.
