# Acceptance criteria

Use these cases on each release. A passing result needs a build identity, a target browser and an observation. This table specifies expectations.

| ID | Action | Expected result |
|---|---|---|
| NAV-01 | Add technical/project-core/api/ping.md and rebuild | API › Ping opens one independent document |
| NAV-02 | Remove the file and rebuild | No stale link or output |
| NAV-03 | Switch Technical to Business in SDLC | SDLC stays selected |
| NAV-04 | Reload a nested document | Its title and active menu persist |
| DIR-01 | Add a project and its URL | One new project link appears |
| DOC-01 | Open Architecture offline | A diagram appears from Mermaid source |
| DOC-02 | Supply invalid diagram syntax | The source remains readable |
| PORT-01 | Extract into a path containing spaces | Links, fonts and documents still resolve |
| CONF-01 | Change brand and initial | Both update throughout the site |
| PDF-01 | Select each PDF link | A valid PDF downloads |
| A11Y-01 | Navigate with keyboard only | Focus remains visible and all routes are reachable |

## Review gates

Check small phones, landscape tablets, desktops and 200% zoom. Fail the build for broken local links. Block release for unreadable content, hidden navigation, accidental disclosure or a missing review URL.

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
