# Quality and release

## Before merging

1. Add a failing test for the proposed behavior. Keep the fixture small.
2. Implement the change. Run node build.cjs, node check.cjs and node --test tests/*.test.cjs.
3. Check the generated diff. Remove obsolete pages and confirm all downloads belong to this edition.
4. Exercise the [acceptance criteria](acceptance.html) in a clean browser. Record the revision, target, result and outstanding exceptions.

## Deployment

The branch publication root is docs. The portal lives in site beneath it. Select development and /docs in the repository Pages settings. Confirm the intended audience before enabling publication. Verify a nested page, refresh it, change audience, then download a PDF.

## Recovery

Revert the faulty change as a new commit, including its generated pages. Confirm the prior URLs, downloads and navigation work. Keep the failed example in the regression suite.

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
