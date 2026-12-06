## 1. Markdown fragments

- [ ] 1.1 Resolve fragments in Markdown targets: headings, repeated headings, code fences, line anchors and same-file links (unit tests of `checkLinks` in `tests/unit/check-links.test.mjs`).
- [ ] 1.2 Confirm that the two Markdown links with fragments in the repository resolve and that a renamed README heading is reported (`npm run check:links`, and the unit test with a renamed heading).

## 2. Download tests

- [ ] 2.1 Read the edition date and the first tariff price that the download tests change from `scripts/download-facts.json` (`npm run test:unit`; the same tests still fail when only the HTML changes).

## 3. Dependencies

- [ ] 3.1 Add `.github/dependabot.yml` for GitHub Actions and npm, monthly and grouped, with the unit test for ecosystem coverage (`npm run test:unit`; GitHub shows the file as valid on the default branch after the merge).
- [ ] 3.2 Note in CONTRIBUTING.md that the OneScript and BSL Language Server pins are updated by hand (read the changed passage).

## 4. Verification and review

- [ ] 4.1 Run `npm run check` and `openspec validate --all --strict`; record the results.
- [ ] 4.2 Obtain the independent review required by `REVIEW.md`, address findings, update the current specification and archive this change.
