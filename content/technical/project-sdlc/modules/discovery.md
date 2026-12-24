# Discovery

Find a newly added guide without editing a menu.

{{flow}}

| Module | Input | Output |
|---|---|---|
| **Discovery** | A nested Markdown file with a title | One page and one matching menu entry |
| [Navigation](navigation.html) | The current module, audience and subject | The corresponding page with two active selectors |
| [Rendering](rendering.html) | Markdown, templates and local assets | A portable document with a stable URL |

## Regression test

Add api/ping.md, rebuild, then remove it and rebuild. Verify that neither a dead link nor a stale page survives. Record the tested revision, actual output and pass or failure.

[Read acceptance criteria](../../../technical/project-sdlc/acceptance.html)

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
