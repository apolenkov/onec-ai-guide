## Context

The README table lists what 1C does for each address and manager action. The browser demo implements it in JavaScript. A configuration would implement it in a document form and a common module.

## Decisions

- **One decision function.** `ЗаказыПокупателейКлиентСервер.НужноПодтверждение(АдресДоставки, Проведение, АдресПодтвержден)` returns whether the form must stop the write and ask the manager. The form's `ПередЗаписью` handler calls it, and after a "yes" writes again with `АдресПодтвержден` set. The test calls the same function.
- **OneScript runs the test.** OneScript executes 1C-language modules without the platform, so the test runs on a public CI runner. The release is pinned and its SHA-256 digest is checked.
- **BSL Language Server checks the module.** The guide names it for code review, so CI runs it on the example and fails on any diagnostic.

## Risks

- OneScript is not the platform: the form handler is shown in the README, not executed. The test covers the decision; a Vanessa Automation scenario in a real base would cover the form.
