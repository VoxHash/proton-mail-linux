# Example 01 — Install and run tray unit tests

## Goal

Install the public monorepo and confirm tray-related Jest tests pass.

## Commands

```bash
git clone https://github.com/VoxHash/proton-mail-linux.git
cd proton-mail-linux

fnm install 24.18.0   # or any Node ^24.18.0
fnm use 24.18.0
corepack enable
corepack prepare yarn@4.18.0 --activate

yarn install
yarn workspace proton-inbox-desktop test
```

## Expected result

- `yarn install` completes without `@rowsncolumns` workspace errors.
- Jest runs suites under `applications/inbox-desktop`, including:
    - `src/utils/tray/tray.test.ts`
    - `src/utils/tray/appQuitting.test.ts`
    - `src/utils/menus/menuApplication.test.ts`
    - `src/utils/view/windowClose.test.ts`

Validated on 2026-10-05: **36** suites / **385** tests passed on Node v24.18.0.

No Proton login is required for this example.
