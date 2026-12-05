## 1. Checks

- [ ] 1.1 Add `package.json` with pinned development dependencies and `npm run check` (proved by the CI run).
- [ ] 1.2 Check internal links and fragments in every HTML page and the README (proved by `npm run check:links`).
- [ ] 1.3 Compare dated facts between HTML chapters and downloads (proved by `npm run check:downloads`).
- [ ] 1.4 Lint browser scripts and validate HTML (proved by `npm run lint`).
- [ ] 1.5 Test the order example, its fallback, legacy fragments, return routes and narrow screens in Chromium (proved by `npm run test:e2e`).
- [ ] 1.6 Run all checks on pull requests and `main` with pinned actions (proved by a green run on the pull request).

## 2. Reader entry points

- [ ] 2.1 Rewrite the README opening around the order example and add an English summary, layout and commands (proved by the README link check).
- [ ] 2.2 Add `SECURITY.md` and `CONTRIBUTING.md` (proved by the README link check).

## 3. Defects found by the checks

- [ ] 3.1 Fix each defect the new checks report and list it in the pull request.
