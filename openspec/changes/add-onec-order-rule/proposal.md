## Why

The guide's order example runs in the browser as a JavaScript demo. A 1C developer cannot see the rule written in the 1C language, or a test for it, although the guide recommends static analysis and unit tests for 1C code.

## What Changes

- Add the order rule as a function of a 1C common module and a test of the README decision table.
- Run the test in CI with OneScript, an open-source runtime for the 1C language that needs no 1C:Enterprise platform.
- Check the module with BSL Language Server in CI.
- Show in a README next to the module how a document form calls the rule.

## Out of scope

- A 1C configuration and tests in YAxUnit or Vanessa Automation: they need the 1C:Enterprise platform and a licence, which a public CI runner does not have.
- The cancel row of the table. Cancelling is form behaviour: the form does not write the order again. It stays covered by the browser demo.

## Capabilities

### New Capabilities

- `onec-order-rule`: the order rule in the 1C language with a test that CI runs.

### Modified Capabilities

## Impact

Adds `examples/order-address/` and a CI job that downloads pinned OneScript and BSL Language Server releases and checks their SHA-256 digests. Pages, URLs and downloads stay the same.
