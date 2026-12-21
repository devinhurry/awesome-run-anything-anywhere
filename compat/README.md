# Compatibility snapshots

Run `node scripts/compat/scrape.mjs nxnative` or `node scripts/compat/scrape.mjs s2arm` with Node 22+ and review the resulting diff before committing. Source allowlists, HTTP limits, schema validation and atomic replacement keep failed scrapes from clobbering a snapshot. Run `node --test scripts/compat/*.test.mjs`.

- nxnative: the upstream profile index is not proof that every game plays. Mac opening/boot/provisional/playtest scopes are shown separately. Frame-rate settings are not device results. A deliberately narrow extractor reads the documented Switch 1 Tears of the Kingdom benchmark and preserves its exact conditions. The linked cross-project community site is not used as nxnative evidence.
- S2Arm: upstream site profiles are matched by program ID and host to the official device table. An unmatched ID stays unnamed. No device model, FPS, dates or playthrough completion are inferred.
- `testDate: null` means a test date was not provided. No fetch date, publication date or issue creation timestamp stands in for it. Project snapshots and individual observations each carry attribution.
- No Issues are imported or published automatically. A future reviewed importer should accept an explicit project and title ID, game/app builds, exact device, test scene, metric and explicit test date; reject missing identity or mixed projects before publication.

### Nintendo Switch game icon links

`game-icons.json` contains US eShop **links only**, based on [Switch Icons' public icon metadata](https://github.com/Marxally/switchicons/blob/cfe3d78e5b61e4a260ff808fcffa8c0838126b3d/data.json). Artwork remains on Nintendo's CDN and belongs to the relevant rights holders. Exact catalog title IDs and source platforms are required; NSUIDs, unknown IDs, ambiguous editions and conflicting icon URLs are not mapped. The UI lazily loads a matching image without a referrer and keeps the game label if the image is unavailable.

`python3 scripts/game-icons.py` validates the current index offline. To refresh it from its reviewed, pinned public metadata revision, use `python3 scripts/game-icons.py --refresh`, then `node scripts/catalog.mjs` to rebuild cache keys. Review a metadata revision change and its coverage before adopting it; there is no automatic scheduled pull.

Run `node scripts/compat/refresh.mjs all --dry-run` to validate every public source
and report counts without writing. Omit `--dry-run` to refresh the local snapshots
after every source passes, then review the Git diff as one batch before committing.
A fetch, schema, or unexpected row-loss error writes nothing. The command does not
set game test dates or publish the resulting files.

For exact Switch 2 IDs absent from the icon metadata, `game-art-sources.json` explicitly attributes a few official Nintendo storefront images. These are artwork, not the game’s embedded icon. The generated link index prefers an exact icon when available; there are no image binary files in this directory.
