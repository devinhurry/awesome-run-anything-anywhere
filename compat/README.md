# Compatibility snapshots

Run `node scripts/compat/scrape.mjs nxnative` or `node scripts/compat/scrape.mjs s2arm` with Node 22+ and review the resulting diff before committing. Source allowlists, HTTP limits, schema validation and atomic replacement keep failed scrapes from clobbering a snapshot. Run `node --test scripts/compat/*.test.mjs`.

- nxnative: the upstream profile index is not proof that every game plays. Mac opening/boot/provisional/playtest scopes are shown separately. Frame-rate settings are not device results. A deliberately narrow extractor reads the documented Switch 1 Tears of the Kingdom benchmark and preserves its exact conditions. The linked cross-project community site is not used as nxnative evidence.
- S2Arm: upstream site profiles are matched by program ID and host to the official device table. An unmatched ID stays unnamed. No device model, FPS, dates or playthrough completion are inferred.
- `testDate: null` means a test date was not provided. No fetch date, publication date or issue creation timestamp stands in for it. Project snapshots and individual observations each carry attribution.
- No Issues are imported or published automatically. A future reviewed importer should accept an explicit project and title ID, game/app builds, exact device, test scene, metric and explicit test date; reject missing identity or mixed projects before publication.
