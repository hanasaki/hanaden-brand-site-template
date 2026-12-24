# Configuration reference

The site uses a small TOML subset. Each setting occupies one line. Use double-quoted strings, arrays of strings or booleans. Use whole-line comments beginning with #. Keep route and file names lowercase with hyphens.

| Setting | Meaning |
|---|---|
| brand, initial, title | Navigation identity, badge and home heading |
| tagline, summary, navigation | Landing copy and return link |
| audiences, topics | Two labels on each independent selector |
| routes | Four source directories in audience-major order |
| module_label, module_ids, module_names | Module menu label, ordered filenames without extensions and display labels |
| headings, descriptions, tags | Four matching landing choices |
| directory, projects, destinations, summaries | Directory heading and parallel project arrays |
| downloads, documents | Compact link labels and matching filenames under files |
| copyright, version, pages | Footer and narrow-screen menu label |
| logo, banner, particles | Asset filenames and background motion switch |

## Add a portal

Append a project name, matching destination and summary at the same position. An HTTPS address can point to an independent site. A relative path such as technical/project-sdlc/index.html links to a bundled section. For a separate local portal copy its complete output under files/portals/demo and use files/portals/demo/index.html.

## Change the design

Edit **docs/site/assets/theme.css** for palette, type size, spacing, widths and responsive breakpoints. It loads last. The original shared rules remain in **docs/site/assets/style.css**. The page shell and navigation markup live in **theme/**. Replace the files in **docs/site/files/** when changing downloads. Remove unneeded files as the entire directory is published.

## Content conventions

Each route needs index.md. Other Markdown filenames become page names. Nested folders become groups. Sort by prefixing a filename with a number and a hyphen. The H1 controls the displayed name. Use relative .html links. Headings at level two create fragment targets. Include a fenced mermaid block for live diagrams. Only build trusted Markdown because HTML is allowed.

## Rename a route or publish a new edition

If you change a route, rename its source directory and update links to that directory in Markdown and project destinations. Rebuild and run the link checker before release. Keeping the routes stable preserves bookmarks.

The included PDFs are edition snapshots. Replace them with new files when changing content or branding. Keep the files directory with the HTML. Confirm their titles, contents and permissions before sharing the site.

## Add a module

Add its ID and display name to the two module arrays. Place a matching modules/ID.md under each of the four routes. Include the flow placeholder used by the existing modules to display the linked processing stages. Changing either header selection keeps the module path. Add links in the Markdown comparison tables where needed.

The generated HTML lives in docs/site. Keep assets and files there. Publish only reviewed content. The builder removes obsolete pages it generated, leaving manually maintained resources intact.

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
