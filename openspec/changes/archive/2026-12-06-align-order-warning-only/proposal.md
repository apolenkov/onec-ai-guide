## Why

The demonstration card dated 6 December says that an order without a delivery address is posted after an informational warning. The website, BSL example and tests instead require the user to confirm posting. The maintainer selected the warning-only rule: an empty address must not add a confirmation step.

## What Changes

- Use one warning-only rule in the card, README, browser example, BSL example and current specifications.
- Keep three business cases: posting with an address, posting without an address, and saving a draft.
- Make the BSL function decide whether to display an informational message; the form must not stop or repeat writing solely because the address is empty.
- Check all three case rows, including ordinary spaces, in OneScript and state separately what requires the 1C platform.
- Align the narrative HTML, acceptance tables and their PDF, DOCX and PPTX downloads.
- Make the two guide PDFs reproducible from the chapter HTML with the same print command used for the briefing.

## Out of scope

- A real 1C configuration, platform execution, or a claim that posting, document movements or user rights have been tested on 1C.
- Postal-address validation, new roles, a separate approver, or a universal rule for posting from lists, background processing and exchange.
- Rewriting archived OpenSpec changes or historical publication snapshots.

## Capabilities

### New Capabilities

### Modified Capabilities

- `onec-order-rule`: a warning decision without confirmation and an explicit boundary between function tests and platform tests.
- `publication-checks`: a warning-only browser example and matching current downloads.
- `guide-publication`: consistent teaching requirements and acceptance checks across formats.

## Impact

Changes the order example, its tests, the guide passages that describe it, and their current downloads. Existing routes, anchors, unrelated dated facts and historical change records remain in place. The Google Docs card is updated separately to state the same agreed rule.
