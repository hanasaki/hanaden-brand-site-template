# Architecture

At build time the generator discovers the files recursively, constructs each section menu and writes ordinary HTML documents. The browser handles navigation natively. Mermaid draws diagrams when the document opens.

```mermaid
flowchart TD
 A[Site settings] --> C[Page generator]
 B[Markdown folders] --> C
 C --> D[HTML pages and menus]
 E[Theme and assets] --> F[Portable directory]
 D --> F
 G[PDF files] --> F
 F --> H[Browser]
 H --> I[Live diagrams]
 H --> J[Document links]
```

## Separation of responsibilities

The generator assembles navigation, headings and relative paths. The shared stylesheet and templates define presentation. The browser script handles diagrams and optional particles. Each URL has an actual HTML document. A browser can follow ordinary links even when scripting is disabled.

## Changes from V-Universe

The original four-way selector and right-hand menu remain. Navigation entries now come from discovered files. On smaller screens the section list collapses into a native disclosure. Wide tables become labeled rows. Text links replace prominent download panels. A local JavaScript build step reuses the supplied Markdown library and the browser language.

## Limits

Static hosting cannot enumerate new files on its own. Rebuild after edits. This package does not provide access control. Use the hosting service to restrict distribution. This portal ships with browser assets and PDF snapshots.

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
