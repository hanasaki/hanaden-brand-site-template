# Discovery

Find a newly added guide without editing a menu.

{{flow}}

| Module | Input | Output |
|---|---|---|
| **Discovery** | A nested Markdown file with a title | One page and one matching menu entry |
| [Navigation](navigation.html) | The current module, audience and subject | The corresponding page with two active selectors |
| [Rendering](rendering.html) | Markdown, templates and local assets | A portable document with a stable URL |

## Implementation

Scan the route tree and sort paths with numeric ordering. Read the first H1 for each label.

[Review this module’s release checks](../../project-sdlc/modules/discovery.html)

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
