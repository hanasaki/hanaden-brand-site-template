# Build your site

Start with the editable package. The generated **docs/site/index.html** is the offline entry point. Reading requires no installation. To rebuild, use Node.js 22 or later. The Markdown parser is included. No network install is required.

## 1. Set your identity

Edit **site.toml** in the package root. Change brand, initial, title, descriptions and footer. Replace the logo and banner files in **docs/site/assets/**. See the [configuration reference](configuration.html).

## 2. Add your first page

Create **content/technical/project-core/api/ping.md**. Start with a level-one heading.

```markdown
# Ping

Send GET /ping. Expect HTTP 200 and a body of pong.

## Failure case

A timeout is a failed check.
```

## 3. Generate and check

Run these commands in the package root. The generator refreshes generated HTML in docs/site. Keep source files under content, assets and files.

```sh
node build.cjs
node check.cjs
```

Open **docs/site/index.html**, choose Technical and Product, then find Ping under API. Rebuild after adding, renaming or removing a file.

## 4. Distribute

Copy the entire docs/site directory to a static host or deliver it as a compressed archive. Extract before opening. Check the destination from a reader’s account and verify [acceptance criteria](../project-sdlc/acceptance.html).

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
