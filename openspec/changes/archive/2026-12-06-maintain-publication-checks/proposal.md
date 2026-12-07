## Why

Three gaps remain in the publication checks and their upkeep:

- A link from one Markdown file to a heading in another, such as the example README linking to the README heading about the order example, is not checked. Renaming the heading would break the link and every check would stay green.
- The unit tests of the download check mutate the real files, which is deliberate, but two of them search for a literal date and a literal price. A routine update of that date or price fails tests that are unrelated to the update.
- Actions are pinned to commits and npm packages to exact versions, but nothing proposes updates.

## What Changes

- Check fragments that point into Markdown files: headings as GitHub numbers them, and line anchors such as `#L10`.
- Read the edition date and the first tariff price that the download tests change from `scripts/download-facts.json` instead of repeating them in the tests.
- Add `.github/dependabot.yml` for GitHub Actions and npm, monthly and grouped, and a unit test that every pinned ecosystem has an entry.
- Say in CONTRIBUTING.md that the OneScript and BSL Language Server pins in `ci.yml` are updated by hand.

## Out of scope

- Moving files, the edition date, legacy bookmarks and the published downloads.
- The 1C example, its policy and its tests.
- Publishing through a GitHub Actions deployment or protecting `main`: both are repository settings.
- Checking fragments of external Markdown files, setext headings and headings written as raw HTML.

## Capabilities

### New Capabilities

### Modified Capabilities

- `publication-checks`: Markdown fragments are checked, and pinned dependencies are refreshed by pull requests.

## Impact

Adds one scenario and one requirement to `publication-checks`. Changes `scripts/check-links.mjs`, `tests/unit/check-links.test.mjs`, `tests/unit/check-downloads.test.mjs` and CONTRIBUTING.md, and adds `.github/dependabot.yml` with its test. Merging the dependency file starts automated pull requests, at most one per ecosystem each month.
