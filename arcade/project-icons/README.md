# Project icons

The gallery self-hosts small PNGs from each named project's official repository. These marks identify projects only, do not imply endorsement, and are subject to each rights holder's original terms and any trademark rights. See [sources.json](sources.json) for per-file attribution.

- Run `python3 scripts/refresh-project-icons.py` on macOS to refresh the approved sources. Run `python3 scripts/refresh-project-icons.py --check` offline to check PNG integrity and the snapshot hashes.
- Adding or overriding a project's icon means adding its slug and a reviewed official icon path to the manifest, then refreshing. Do not use social previews, user avatars, publisher-wide icons or game art to stand in for a project.
- No launcher mark was identified for nxnative in its official repository; the site keeps the monogram instead of using its games' app icons. Unknown projects also keep the monogram.

Run `python3 scripts/refresh-project-icons.py --discover` to print review-only candidates from the five explicitly approved official homepages. Discovery inspects same-origin declared icons, performs no icon requests and changes nothing. A site favicon can be publisher branding rather than a particular app icon; verify the project identity and right source before adding it to the manifest.
