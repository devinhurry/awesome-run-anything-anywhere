#!/bin/sh
set -eu
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT HUP INT TERM
npm install --prefix "$scratch" --no-audit --no-fund --silent playwright@1.57.0
if [ -n "${RAA_BROWSER_CHANNEL:-}" ]; then
 : # Use a locally installed browser when explicitly requested.
elif [ "${CI:-}" = true ]; then
 "$scratch/node_modules/.bin/playwright" install --with-deps --only-shell chromium
else
 "$scratch/node_modules/.bin/playwright" install --only-shell chromium
fi
RAA_PLAYWRIGHT_MODULE="$scratch/node_modules/playwright/index.mjs" node tests/browser/smoke.mjs
