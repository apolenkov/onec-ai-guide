## 1. Checks

- [x] 1.1 Add `package.json` with pinned development dependencies and `npm run check` (proved by the CI run).
- [x] 1.2 Check internal links and fragments in every HTML page and the README (proved by `npm run check:links`).
- [x] 1.3 Compare the full PDF text and the dated facts of DOCX and PPTX with the HTML chapters (proved by `npm run check:downloads`).
- [x] 1.4 Lint browser scripts and validate HTML (proved by `npm run lint`).
- [x] 1.5 Test the order example, its fallback, the stage map, legacy fragments, return routes and narrow screens in Chromium (proved by `npm run test:e2e`).
- [x] 1.6 Run all checks on pull requests and `main` with pinned actions (proved by a green run on the pull request).
- [x] 1.7 Unit-test the link and download checks with the edits they must reject (proved by `npm run test:unit`).
- [x] 1.8 Report broken external links weekly without blocking pull requests (proved by a green run of `.github/workflows/links.yml` on the pull request).
- [x] 1.9 Reprint the briefing PDF from its HTML (proved by `npm run print:pdf` giving the published page count and text).

## 2. Reader entry points

- [x] 2.1 Rewrite the README opening around the order example and add an English summary, layout and commands (proved by the README link check).
- [x] 2.2 Add `SECURITY.md` and `CONTRIBUTING.md` (proved by the README link check).

## 3. Defects found by the checks

- [x] 3.1 Fix each defect the new checks report and list it in the pull request.
