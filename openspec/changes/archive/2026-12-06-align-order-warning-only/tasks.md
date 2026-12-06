## 1. Rule and automated examples

- [x] 1.1 Replace the confirmation predicate and form flow with a nonblocking warning that preserves any existing refusal (OneScript test and BSL Language Server; real form execution remains outside this repository).
- [x] 1.2 Share the three warning-only rows between README and `cases.json`, test all six input combinations without skips, and report the function-test scope (`oscript examples/order-address/test.os` and `npm run test:unit`).
- [x] 1.3 Update the browser result, controls, no-JavaScript text and scenarios to show posting without an additional answer (`npm run test:e2e`).

## 2. Requirements and publications

- [x] 2.1 Align narrative HTML, T1–T5, current OpenSpec requirements and contribution guidance with the chosen rule while preserving routes and unrelated facts (`npm run lint`, `npm run check:links`, and a review of the rule passages).
- [x] 2.2 Make all three current PDFs reproducible from HTML, update affected PDF, DOCX and PPTX files, and check the chosen rule in the downloads (`npm run print:pdf`, `npm run check:downloads` and visual inspection of the changed pages/slides).
- [x] 2.3 Update the Google Docs demonstration card with the same answer and three acceptance cases (read back the modified paragraphs; no repository test can prove this external edit).

## 3. Verification and review

- [x] 3.1 Run `npm run check`, the OneScript test and BSL Language Server; record actual successes, failures and unexecuted platform checks.
- [x] 3.2 Open the changed example, follow its chapter navigation and return, and inspect narrow and desktop layouts (browser scenarios and direct visual inspection).
- [x] 3.3 Obtain the independent review required by `REVIEW.md`, address findings, update the current specifications and archive this change after its required checks are complete.
