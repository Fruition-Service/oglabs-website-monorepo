#!/usr/bin/env bash
# Make the link-preview image for one blog post and register it.
#   nextjs/scripts/og-blog.sh <post-slug> <photo path or https URL>
# Writes public/og/blog-<slug>.jpg (1200x630, photo full bleed, brand logo top left) with the shared
# template at ~/Images/Logos/_tools/og_blog.py (needs local Chrome), then adds the slug to
# src/content/og-blog-slugs.json. Commit both. A post whose slug is not in that list falls back to
# its own cover image (see generateMetadata in src/app/blogs/[slug]/page.tsx).
set -euo pipefail
slug="${1:?post slug}"; photo="${2:?photo path or URL}"
root="$(cd "$(dirname "$0")/.." && pwd)"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
if [[ "$photo" == http* ]]; then curl -sL "$photo" -o "$tmp/photo"; photo="$tmp/photo"; fi
python3 "$HOME/Images/Logos/_tools/og_blog.py" og-labs --image "$photo" --out "$root/public/og/blog-$slug.jpg"
python3 - "$root/src/content/og-blog-slugs.json" "$slug" <<'PY'
import json, sys
path, slug = sys.argv[1], sys.argv[2]
slugs = set(json.load(open(path)))
slugs.add(slug)
json.dump(sorted(slugs), open(path, "w"), indent=2)
open(path, "a").write("\n")
PY
ls -l "$root/public/og/blog-$slug.jpg"
