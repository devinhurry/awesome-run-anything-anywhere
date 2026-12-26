# Contributing

Thanks for helping make this list better. The goal is a reliable map of routes that actually work, not a list of every project that mentions emulation.

## What belongs here

A project should meet all of these:

1. It lets software run on a host it was not built for, or makes a meaningful part of that route possible.
2. It has a public source, release, or official documentation page.
3. The guest → host route can be described concretely.
4. Its limitations can be stated honestly.
5. It does not exist primarily to distribute copyrighted games, firmware, BIOS files, or keys.

Projects may be experimental, archived, or commercial. Label them accurately.

## What does not belong here

- Ordinary application containers, remote desktop, and cloud streaming.
- Storefronts, launchers, and compatibility-rating databases.
- DRM removal, anti-cheat bypasses, and piracy tools.
- Projects that only redistribute ROMs, ISOs, BIOS files, firmware, keys, or game data.
- Speculative routes with no working implementation.

## Adding a project

1. Pick the right category. If a project spans categories, choose the primary mechanism.
2. Edit `catalog.json`. Add **one** record in `projects` with a stable ID, category index, both languages, and primary-source links. Use the appropriate position in project order. Names become GitHub heading anchors.
3. Add only verified routes in `guests`. Each group is one observed source × destination combination; references in `projects` point at project IDs. Descriptions may reference a project by a one-based placeholder such as `{1}` or `{1|short label}` to attach a qualification. Unmentioned IDs are linked automatically in both languages. A blank destination is explanatory history and does not offer a runnable route. Never multiply independent source and destination lists. Host groups are single-platform records: a project that runs on three platforms gets three group entries (one per platform), never a compound label such as `Windows / Linux / macOS`; put qualifiers such as native ports in the description. Apple mobile hosts merge under one `iOS / iPadOS` label — do not split `iOS`, `iPadOS`, `iPad`, or `iPhone`; use `iPhone` only for a system running directly on iPhone hardware rather than as an iOS app.
4. The compact `overview` matrices and `hostIndex` are separately curated summaries, sometimes at a different granularity; preserve qualifiers, native routes and explicitly unavailable combinations. Do not duplicate ordinary additions there. Apple-mobile entries in the host index are generated from the exact forward routes; add or qualify those only in the guests table. The complete `MATRIX*.md` (forward and reverse), README guest listing, and Pages path selector all derive automatically from `guests`. Edit an editorial note only when its existing, narrower claim needs correction. Generic wording outside the catalog lives in `catalog-templates/`.
5. Run `node scripts/catalog.mjs`, then `node scripts/catalog.mjs --check` and `node --test tests/catalog.test.mjs`. Commit the catalog and generated READMEs together. Pages reads the same JSON directly; do not edit a generated README by hand.
6. Run a link check (see below).

Optional project artwork goes in the existing catalog record as an `icon` object with `url` and `source`. Use a small, official project-provided PNG/SVG/ICO at an immutable GitHub source commit; avoid partner logos and large artwork. The site lazily displays the link without a referrer and falls back to initials if it fails. Do not add new image bytes to the repository merely to fill a missing mark.

## Catalog visibility

Run `node scripts/activity.mjs && node scripts/catalog.mjs` to refresh using GitHub CLI authentication. The retained source lists all projects. The site, both READMEs and route matrices omit a project only if its official public source has **under 50 stars** and its latest default-branch commit is **older than one calendar year** (UTC day, as of the recorded refresh). An exact anniversary or 50 stars stays visible. Non-GitHub sources, ambiguous links and unavailable repositories stay visible. An API outage aborts without replacing the snapshot. Review the data and generated changes before committing.

## Status labels

| Label | Use when |
| --- | --- |
| **Mature** | Widely used and stable for the stated route. |
| **Active** | Maintained and improving, with uneven compatibility. |
| **Experimental** | Early-stage, limited titles/features, expected breakage. |
| **Legacy** | Discontinued, deprecated, or superseded. |
| **Proprietary** | Closed-source or commercial. |

If a project is both proprietary and experimental, choose the label that matters most to a reader and explain the rest in the paragraph.

## Writing style

- Write in English for `README.md` and Simplified Chinese for `README.zh-CN.md`.
- Keep descriptions factual and specific. Avoid marketing language.
- State the main limitation; do not hide it in a footnote.
- Prefer primary sources: official documentation, release notes, and the project repository.
- Use the project's current official name, and mention renames or forks when relevant.
- Link to the source or official site, not to a mirror, unless the mirror is the canonical source (for example, projects that moved off GitHub).
- Do not use emojis unless the repository explicitly adopts them.

## Link checks

The repository uses [lychee](https://github.com/lycheeverse/lychee) through GitHub Actions. To run it locally:

```sh
# Install lychee using the instructions at https://github.com/lycheeverse/lychee
lychee --config .lychee.toml --no-progress './**/*.md'
```

Some official sites block automated requests. If a link is correct but the checker cannot reach it, add a narrowly scoped exclusion to `.lychee.toml` with a comment explaining why. Do not exclude a whole domain just to make the check pass.

## Pull requests

- One project or one coherent documentation change per pull request.
- Explain the route and why the project belongs in the list.
- Include the date you verified the source if the project changes frequently.
- Be ready to update the entry if a maintainer asks for clarification.
- By contributing, you agree that your text is licensed under the repository's MIT license.

## Legal

Do not contribute links to copyrighted content, firmware, BIOS files, decryption keys, or circumvention tools. This list documents execution routes, not content distribution.

The directory ranks snapshots, never live browser requests. The score is 65 × ln(1+stars)/(ln(1+stars)+ln(101)) + 35 × 2^(−UTC calendar days since the default-branch commit/90). Ties and unscored entries retain curated order; missing data scores nothing and follows scored entries. For editorial Experimental entries only, the public view can say Active when a stable published release falls within 90 UTC days, or at least three observed commits by linked accounts not identified as bots span two UTC dates in that window. Samples are bounded to 40 commits and 20 releases: incomplete evidence cannot promote a project. Commit author identities are not retained. Neither activity nor rank certifies maturity or compatibility.

Run `sh scripts/browser-smoke.sh` to test the static site with Chromium at
1440 and 390 CSS pixels. It uses the committed snapshots, serves the real site from
loopback, blocks external requests, and leaves no screenshots or test fixtures.

### Apple route audit

Run `node scripts/apple-coverage.mjs` or `--json` to see which catalogued origins have a Mac, iPhone, or iPad route and which have device observations. Absence means no such entry in this catalog; it is not a compatibility verdict. `--check` validates explicit source links, unique repository declarations, and mapped project IDs offline. Execution mode is a cited project attribute, never inferred from a category. Remote-only projects are not added to local routes.
