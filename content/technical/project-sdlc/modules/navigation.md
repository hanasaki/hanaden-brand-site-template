# Navigation

Keep the selected module when a reader changes perspective.

{{flow}}

| Module | Input | Output |
|---|---|---|
| [Discovery](discovery.html) | A nested Markdown file with a title | One page and one matching menu entry |
| **Navigation** | The current module, audience and subject | The corresponding page with two active selectors |
| [Rendering](rendering.html) | Markdown, templates and local assets | A portable document with a stable URL |

## Regression test

From Technical Product select Business, then SDLC. Confirm that Navigation remains selected after each change and after reload. Record the tested revision, actual output and pass or failure.

[Read acceptance criteria](../../../technical/project-sdlc/acceptance.html)

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
