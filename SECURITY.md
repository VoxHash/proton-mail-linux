# Security Policy

## Supported versions

| Version                  | Supported                   |
| ------------------------ | --------------------------- |
| 1.15.x (inbox-desktop)   | Yes                         |
| Older inbox-desktop tags | Best effort / upstream only |

## Reporting a vulnerability

Do **not** open a public GitHub issue for security problems.

Email **contact@voxhash.dev** with:

- Affected commit or release tag
- Platform (OS, desktop environment, Node/Electron if relevant)
- Impact description and reproduction steps
- Any proof-of-concept limited to demonstrating the issue

You should receive an acknowledgement within 7 days. We will coordinate a fix and disclosure timeline. Please give us a reasonable window before public disclosure.

## Scope notes

- This fork wraps Proton’s web clients in Electron. Treat session cookies, key pinning, and update channels as part of the desktop threat model.
- For issues that also affect https://github.com/ProtonMail/WebClients or official Proton Mail desktop builds, we may forward reports to Proton after triage.
- Proton’s own bug bounty: https://proton.me/security/bug-bounty
