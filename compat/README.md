# Compatibility snapshots

Run `node scripts/compat/scrape.mjs nxnative` or `node scripts/compat/scrape.mjs s2arm` with Node 22+ and review the resulting diff before committing. Source allowlists, HTTP limits, schema validation and atomic replacement keep failed scrapes from clobbering a snapshot. Run `node --test scripts/compat/*.test.mjs`.

- nxnative: the upstream profile index is not proof that every game plays. Mac opening/boot/provisional/playtest scopes are shown separately. Frame-rate settings are not device results. A deliberately narrow extractor reads the documented Switch 1 Tears of the Kingdom benchmark and preserves its exact conditions. The linked cross-project community site is not used as nxnative evidence.
- S2Arm: upstream site profiles are matched by program ID and host to the official device table. An unmatched ID stays unnamed. No device model, FPS, dates or playthrough completion are inferred.
- `testDate: null` means a test date was not provided. No fetch date, publication date or issue creation timestamp stands in for it. Project snapshots and individual observations each carry attribution.

### Nintendo Switch game icon links

`game-icons.json` contains US eShop **links only**, based on [Switch Icons' public icon metadata](https://github.com/Marxally/switchicons/blob/cfe3d78e5b61e4a260ff808fcffa8c0838126b3d/data.json). Artwork remains on Nintendo's CDN and belongs to the relevant rights holders. Exact catalog title IDs and source platforms are required; NSUIDs, unknown IDs, ambiguous editions and conflicting icon URLs are not mapped. The UI lazily loads a matching image without a referrer and keeps the game label if the image is unavailable.

`python3 scripts/game-icons.py` validates the current index offline. To refresh it from its reviewed, pinned public metadata revision, use `python3 scripts/game-icons.py --refresh`, then `node scripts/catalog.mjs` to rebuild cache keys. Review a metadata revision change and its coverage before adopting it; there is no automatic scheduled pull.

Run `node scripts/compat/refresh.mjs all --dry-run` to validate every public source
and report counts without writing. Omit `--dry-run` to refresh the local snapshots
after every source passes, then review the Git diff as one batch before committing.
A fetch, schema, or unexpected row-loss error writes nothing. The command does not
set game test dates or publish the resulting files.

For exact Switch 2 IDs absent from the icon metadata, `game-art-sources.json` explicitly attributes a few official Nintendo storefront images. These are artwork, not the game’s embedded icon. The generated link index prefers an exact icon when available; there are no image binary files in this directory.

### GitHub Issues evidence

`Collect upstream issue evidence` reads public Issues for nxnative, S2Arm, NX2Apple and MacNativeGames daily and on demand. It uses the official API, `state=all` with a 15-minute updated-since overlap and bounded pagination. A successful run saves sanitized state as a cache for the next run and as a 30-day artifact. A failed run leaves the per-source last-success watermarks intact. If the cache expires, the next run scans a seven-day window and always re-fetches each approved issue directly. No attachments, raw text, account IDs or post requests are copied or made.

Use `node scripts/issue-evidence/sync.mjs --dry-run` for a no-write API check or `node --test scripts/issue-evidence/*.test.mjs` for offline tests. `candidates` contains source URLs, state and update metadata only. A queue item is not a run or measured FPS claim. Each approved evidence rule binds to the issue's reviewed title/body fingerprint and stores only checked facts. Edits/deletion remove the entry from the next candidate snapshot and add it to `invalid`; reopen/close updates issue metadata without changing gameplay classification. To publish a removal or an approved change, run `node scripts/issue-evidence/sync.mjs --emit-reviewed`, then `node scripts/catalog.mjs` and review the diff. The workflow never commits, posts, or updates Pages. The site reflects the last reviewed snapshot, not live issue state. Records preserve exact title ID and project; missing test dates stay null, and issue timestamps are not substituted.

Public discussions are not traversed. A specifically reviewed comment can be pinned by its issue number and comment ID, linked directly, and revalidated each run. A different comment under the same issue does not inherit the review.

See [the copyable evidence template](REPORTING.md) for reproducible new reports. Review exact report identity, metrics, output method and historical/retest relationships before adding data.

The 250-entry review display is round-robin across upstream repositories. The separate `pending` checkpoint retains metadata only (up to 1,000 per source). At capacity, the collector saves the bounded queue and reports that repository in `blockedSources`, retaining both of its previous cursors and the exact replay floors. Other sources can continue. Review the pending entries before retrying: entries with an explicit reviewed rule or an upstream edit removing the signal release capacity. The full pending metadata is available in the retained state artifact, even when an older entry is no longer shown in the display slice. Cache and artifact retention still apply.

For a **confirmed** omission in a legacy display-only checkpoint, an operator can preview a bounded replay using `node scripts/issue-evidence/sync.mjs [state-file] --backfill-since=<UTC timestamp within the last seven days> --dry-run`. Omit `--dry-run` only to save the checkpoint. This replay cannot be combined with `--emit-reviewed`; no pending entries publish automatically.

## Collection coverage

[coverage.json](coverage.json) is the public snapshot of collection status, one row per catalog project, including hidden projects. In the website, open a project and expand **Compatibility collection**. This is separate from the repository’s last commit date. It shows the latest verified snapshot on the public site, not a live counter.

The existing **Collect upstream issue evidence** workflow runs the read-only collector. It attaches the machine-readable inventory and structured official candidates as an Actions artifact. The workflow does not publish candidates or update the public snapshot automatically. On overload or partial reads, last successful reads stay unchanged. Projects without an approved compatibility source are inventoried without making a source request. This does not mean that no tests exist.

- Add an upstream compatibility adapter or an explicit primary compatibility reference in `scripts/compat/coverage-sources.mjs`. References are checked for accessibility and expected schema/section; new claims still require manual review. Do not turn a repository homepage into a compatibility source without identifying its documented tests or compatibility section.
- `node scripts/compat/coverage.mjs --state-dir=/tmp/raa-compat` writes the status, conditional fetch cache, and official adapter candidates without changing the site. No raw documents, issue text or unreviewed user information are written. Existing issue approval rules still apply.
- A maintainer can run with `--publish-baseline`, review `compat/coverage.json`, and run `node scripts/catalog.mjs` to publish current timestamps. This does not refresh or replace any existing game records.

DuckStation and PCSX2 read their official serial databases on the existing
compatibility collection workflow. Review artifacts include only ratings
published in those databases; index entries without a grade contribute to the
unknown/indexed counts, not to rated candidates. Their status is not host
specific or an FPS measurement. DuckStation's optional tested emulator build
is not a test date, device, or game version. The initial ledger records a local
verification of the pinned upstream blobs for these two projects, not a new
scheduled scan of the entire catalog. The isolated YAML reader uses the
hash-pinned PyYAML dependency in `scripts/compat/official-yaml.requirements.txt`;
it never evaluates YAML tags or emits ignored configuration.
