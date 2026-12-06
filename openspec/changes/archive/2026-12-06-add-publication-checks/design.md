## Context

The site is static and has no build step. Pages are served from the root of `main`. Browser scripts are small classic scripts. The briefing PDF is printed from its HTML in headless Chrome. The guide PDFs, the DOCX and the PPTX editions use a separate document layout produced outside this repository; all of them are committed as published files.

## Decisions

- **Node scripts with unit tests for static checks.** Link, fragment and download checks are plain Node scripts, so they run the same locally and in CI. HTML is read with parse5, which follows the HTML standard, so comments, entities and attribute positions are handled as in a browser. Each check has `node:test` cases for the edits it must reject.
- **Playwright for behaviour.** The order example, the stage map, legacy fragments and return routes depend on DOM events and URLs. They are tested in Chromium against a local static server, not through a copy of the logic.
- **Decision table for the order example.** Each address and manager action pair has one expected outcome. The test asserts the outcome text, the visible buttons and the posted state, so swapping confirm and cancel fails.
- **Full text for printed editions, facts for the rest.** A PDF carries the same text as its HTML, so the check runs both ways: every paragraph, list item, table cell and subheading of the HTML must appear in the PDF text, and every line of the PDF must appear in the HTML text, so text removed from the HTML is caught as well as text added. Only chapter navigation is left out in both directions. Numbers that CSS counters draw for ordered lists are ignored on lines that start a list item. DOCX and PPTX are laid out separately, so each lists the dated facts it must share with the HTML: prices, limits and dates. A fact matches only as a whole, so "4 декабря" does not match inside "14 декабря".
- **Internal links block, external links do not.** Internal files and fragments are deterministic. External sites are checked by a weekly `lychee` run and before a release (command in `CONTRIBUTING.md`), so a third-party outage cannot block a pull request.
- **Pinned actions and read-only token.** Workflow actions are pinned by commit SHA and the job token can only read contents.

## Risks

- HTML validation may report existing markup. Rules are relaxed only with a written reason in the config.
- Text extraction may split words across lines or hyphenate them. The PDF comparison ignores spaces, hyphens and letter case; facts keep their word boundaries.
- The comparison looks for text, not for its position. A deleted block whose text also appears elsewhere in the printed part, such as a repeated table header, and a change in the order of paragraphs or list items are not caught. A reviewer still compares the order of the reprinted PDF with the page.
- DOCX and PPTX text outside the listed facts is not compared. A change to such text needs a manual check of those files.
