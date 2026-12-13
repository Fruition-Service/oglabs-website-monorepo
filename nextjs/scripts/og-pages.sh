#!/usr/bin/env bash
# Make the link-preview cards for pages (every page except the home page, which keeps the landing card).
#   nextjs/scripts/og-pages.sh            render cards that are missing
#   nextjs/scripts/og-pages.sh --all      re-render every card
#   nextjs/scripts/og-pages.sh /about ... render only these paths
# Reads src/content/og-pages.json ("default" and "pages": path -> title, description), draws
# 1200x630 JPEGs with the shared page template at ~/Images/Logos/_tools/og_page.py (needs local
# Chrome, images only) into public/og/page-<slug>.jpg, and warns about any sitemap route that has no
# entry (it then serves page-default.jpg). Commit the JPEGs together with og-pages.json.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
python3 - "$root" "$@" <<'PY'
import json, os, re, sys
root, args = sys.argv[1], sys.argv[2:]
sys.path.insert(0, os.path.expanduser("~/Images/Logos/_tools"))
import og_page
m = json.load(open(os.path.join(root, "src/content/og-pages.json")))
out_dir = os.path.join(root, "public/og")
slug = lambda p: p.strip("/").replace("/", "-")
jobs = {"/__default": m["default"], **m["pages"]}
force = bool(args)  # --all or explicit paths always re-render
paths = [a for a in args if a != "--all"] or list(jobs)
for p in paths:
    e = jobs.get(p)
    if e is None:
        sys.exit(f"{p} is not in og-pages.json")
    default = p == "/__default"
    out = os.path.join(out_dir, "page-default.jpg" if default else f"page-{slug(p)}.jpg")
    if os.path.exists(out) and not force:
        continue
    og_page.make("og-labs", e["title"], e["description"], "/" if default else p, out)
    print(f"{out} {os.path.getsize(out)//1024} KB")
sm = open(os.path.join(root, "src/app/sitemap.ts")).read()
routes = re.findall(r'^\s+"(/[^"]*)",$', sm, re.M)
missing = [r for r in routes if r != "/" and r not in m["pages"]]
if missing:
    print("no card entry (serves page-default.jpg):", ", ".join(missing))
PY
