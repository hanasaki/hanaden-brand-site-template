# Hanaden Brand Site Template

A self-documenting static portal with two independent navigation choices, module pages, local Mermaid diagrams and compact PDF links. Open **docs/site/index.html** directly or serve **docs/**.

## GitHub Pages

1. In Settings → Pages → Build and deployment, select **Deploy from a branch**.
2. Choose **development** and **/docs**, then Save.
3. Once the Pages deployment succeeds, open [the site](https://hanasaki.github.io/hanaden-brand-site-template/site/). The project root redirects to site/.

Check access and billing before enabling Pages. A private personal repository requires an eligible plan and the resulting site can be public. Do not put internal material under docs. [GitHub publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Develop

Use Node.js 22+ for the offline builder and tests. No package install is required. Browser scripts and the build share JavaScript to reuse the local Markdown and diagram libraries.

```sh
git switch development
git config --local commit.template .gitmessage
node build.cjs
bash package-source.sh
node check.cjs
node --test tests/*.test.cjs
```

Edit site.toml, content/ and theme/. The CSS, fonts, browser scripts and PDFs under docs/site/assets and docs/site/files are maintained directly. Rebuild, review and commit the generated HTML with its source. Keep one logical change per commit. See [the charter](CHARTER.md).

For an offline distribution, archive docs/site and extract it before opening index.html. For a new project, replace all sample content, settings, graphics and PDFs. Use trusted Markdown only. Raw HTML passes through.

## Attribution

The presentation derives from [V-Universe](https://github.com/hanasaki/hanaden-bwrap-enhanced/tree/main/site). Third-party notices accompany Mermaid, Marked, Inter and JetBrains Mono. No additional license grant is implied.

## License and publishing scope

Copyright © 2026 Frederick Bloom. [AGPL-3.0-only](LICENSE). See [NOTICE](NOTICE) for third-party terms and alternative licensing inquiries.

Run `bash package-source.sh` after rebuilding and before publishing. The footer source link intentionally makes the template source, content, tests and bundled assets available to site visitors. Review these files before enabling Pages. Never put credentials or drafts in the publishing inputs.

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
