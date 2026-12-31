#!/bin/bash
# Prints the /cv page to public/camille-markey-cv.pdf, using Google Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
port=4399
tmp="$(mktemp -d)"
server=""
trap '[ -n "$server" ] && kill "$server" 2>/dev/null; rm -rf "$tmp"' EXIT

npx astro build
node_modules/.bin/astro preview --port "$port" &
server=$!
curl -s --retry 20 --retry-connrefused --retry-delay 1 -o /dev/null --fail "http://localhost:$port/cv/"
"$chrome" --headless --user-data-dir="$tmp" --no-first-run --no-pdf-header-footer \
  --virtual-time-budget=5000 --print-to-pdf="$tmp/cv.pdf" "http://localhost:$port/cv/"
mv "$tmp/cv.pdf" public/camille-markey-cv.pdf
echo "CV saved to public/camille-markey-cv.pdf"
