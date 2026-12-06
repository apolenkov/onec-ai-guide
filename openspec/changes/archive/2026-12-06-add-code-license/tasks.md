## 1. License text

- [x] 1.1 Put the scope statement and the MIT text into `LICENSE` and the unchanged CC BY 4.0 legal text into `LICENSE-CC-BY-4.0` (`git show main:LICENSE | diff - LICENSE-CC-BY-4.0` is empty).
- [x] 1.2 Describe the same split in the README license section and the English summary (`npm run check:links` resolves the link to `LICENSE`).

## 2. Verification

- [x] 2.1 Every tracked file falls under exactly one rule: the guide text and the two named data files under CC BY 4.0, every other file under MIT except the two license texts, which are not licensed works (`git ls-files` grouped by extension, recorded in the pull request).
- [x] 2.2 Run `openspec validate --all --strict` and `npm run lint`, `npm run test:unit`, `npm run check:links`.
- [x] 2.3 Obtain the independent review required by `REVIEW.md`, address findings and archive this change.
