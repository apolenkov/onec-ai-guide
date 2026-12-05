## Context

The site is static and has no build step. Pages are served from the root of `main`. Browser scripts are small classic scripts. The downloads are committed artifacts printed from the HTML (PDF) or generated with python-docx and python-pptx.

## Decisions

- **Node test runner for static checks.** Link, fragment and download checks are plain Node scripts with no runtime dependencies, so they run the same locally and in CI.
- **Playwright for behaviour.** The order example, legacy fragments and return routes depend on DOM events and URLs. They are tested in Chromium against a local static server, not through a copy of the logic.
- **Decision table for the order example.** Each address and manager action pair has one expected outcome. The test asserts the outcome text, the visible buttons and the posted state, so swapping confirm and cancel fails.
- **Facts, not bytes, for downloads.** Each download lists the dated facts it must share with its HTML chapter (prices, limits, dates). The check extracts text with `pdftotext` and from the Office XML and fails when a fact is missing from either side.
- **Internal links block, external links do not.** Internal files and fragments are deterministic. External sites are checked on demand with `lychee` (command in `CONTRIBUTING.md`), so a third-party outage cannot block a pull request.
- **Pinned actions and read-only token.** Workflow actions are pinned by commit SHA and the job token can only read contents.

## Risks

- HTML validation may report existing markup. Rules are relaxed only with a written reason in the config.
- Text extraction may split words across lines. Facts are short and the comparison normalises whitespace and soft hyphens.
