## Context

The old example treats a warning as a question with confirmation and cancellation. The demonstration card allows posting without an additional answer. The selected policy is `warning-only`; the original confirmation flow is retained only in archived change history.

## Decisions

- **One message decision.** The common-module function takes the address and whether the operation is posting. It returns true for posting with an empty string or an address consisting of ordinary spaces. It takes no confirmation flag.
- **One ordinary write.** The form displays a nonblocking informational message and lets the normal write continue. It preserves an existing refusal and does not set refusal to false, open a confirmation question or repeat writing for this rule.
- **Three business rows.** `cases.json` holds the same rows as the README and explicit warning expectations. OneScript expands them into six input combinations: one filled posting address, two empty posting addresses, and three draft addresses. No confirmation or cancellation row remains to skip.
- **Explicit scope.** The teaching scenario uses the Post command in a document form on a previously saved, unposted order with other validation conditions met. Other channels and the actual metadata require separate configuration-specific acceptance.
- **Separate evidence.** OneScript proves the decision function, BSL Language Server provides static diagnostics, and Playwright checks the browser model. None proves document posting or movements on 1C. The guide describes platform tests as work to perform, not as completed results.
- **Consistent publications.** T2 requires a warning and posting without another user action; T5 checks ordinary spaces rather than inventing postal validation. Current PDF, DOCX and PPTX files are updated with their HTML, and the selected rule is included in the download consistency checks. The two guide PDFs are printed from the combined HTML chapter parts using a versioned print layout; the briefing keeps its page print styles. One command reproduces all three PDFs. DOCX and PPTX retain their separately edited Office layouts.

## Risks and verification

- Displaying a message is platform-dependent even when its predicate passes in OneScript. The example must retain its explicit unexecuted-platform limitation.
- A warning must not override another handler's refusal. Review the handler and include that case in the platform acceptance plan.
- A successful browser model does not imply a successful document operation. Labels and evidence must retain that distinction.
- Run `npm run check`, the OneScript test and the BSL Language Server job for the changed files. Inspect changed print layouts after export. Record actual results before archiving this change.
