# Repository instructions

## Game covers
- Commit only the verified HTTPS artwork URL and its source page. Never commit original or derived cover files, embedded images, or base64 copies. Temporary verification may read headers or stream the artwork outside the repository.
- Match the game and edition to an official storefront or publisher source. Leave the existing placeholder when a reliable match or safe link is unavailable.

## Project display names
- For a project backed by one official public GitHub repository, record its verified case-sensitive `owner/name` in `catalog.json` as `githubRepo`. Both languages show the repository's exact `name`. Verify repository identity with GitHub metadata; strip branch/file/issue/release paths before querying.
- Keep localized names as search labels and historical anchors. Never assign a supporting repository to an organization-wide or multi-repository project; keep its established name. Non-GitHub projects keep their normal names.
- Run `node scripts/catalog.mjs` after changing project names or repository metadata.
