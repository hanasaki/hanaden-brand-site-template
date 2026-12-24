# Navigation

Keep the selected module when a reader changes perspective.

{{flow}}

| Module | Input | Output |
|---|---|---|
| [Discovery](discovery.html) | A nested Markdown file with a title | One page and one matching menu entry |
| **Navigation** | The current module, audience and subject | The corresponding page with two active selectors |
| [Rendering](rendering.html) | Markdown, templates and local assets | A portable document with a stable URL |

## Implementation

Keep the module path relative to its section. Change one dimension of the route matrix and resolve the path under the destination section.

[Review this module’s release checks](../../project-sdlc/modules/navigation.html)

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
