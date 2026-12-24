# Rendering

Read the same guide online and from an extracted folder.

{{flow}}

| Module | Input | Output |
|---|---|---|
| [Discovery](discovery.html) | A nested Markdown file with a title | One page and one matching menu entry |
| [Navigation](navigation.html) | The current module, audience and subject | The corresponding page with two active selectors |
| **Rendering** | Markdown, templates and local assets | A portable document with a stable URL |

## Implementation

Compile Markdown into HTML at build time. Preserve fenced Mermaid source for the browser and initialize the diagram library only on pages that need it.

[Review this module’s release checks](../../project-sdlc/modules/rendering.html)

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
