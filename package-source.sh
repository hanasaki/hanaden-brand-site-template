#!/usr/bin/env bash
# Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
# Package only the distributed source, never the checkout or its history.
set -euo pipefail
cd "$(dirname "$0")"
archive=docs/site/files/template-source.tar.gz
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
tar --sort=name --mtime=@0 --owner=0 --group=0 --numeric-owner \
  --exclude=template-source.tar.gz -cf - \
  README.md CHARTER.md NOTICE LICENSE site.toml build.cjs check.cjs \
  package-source.sh tests content theme tools docs/site/assets docs/site/files \
  docs/index.html docs/.nojekyll | gzip -n > "$tmp"
tar -tzf "$tmp" >/dev/null
install -m 644 "$tmp" "$archive"
