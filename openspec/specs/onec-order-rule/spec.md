# onec-order-rule Specification

## Purpose

Show the order rule from the guide in the 1C language, with a test of the README table that CI runs without the 1C platform.

## Requirements

### Requirement: The order rule is written and tested in the 1C language
The repository SHALL contain the order rule as a 1C common-module function that decides whether a write must stop and ask the manager. A test SHALL check the function against every row of the README table that does not depend on the form. CI SHALL run the test with OneScript and SHALL fail when a row disagrees or when BSL Language Server reports a diagnostic in the module.

#### Scenario: The rule forbids posting without an address
- **WHEN** the function keeps asking after the manager has confirmed posting without an address
- **THEN** the test fails and names the row "Пустой, провести, затем подтвердить".

#### Scenario: A draft is saved without an address
- **WHEN** the manager saves a draft with an empty address
- **THEN** the function does not ask, and the test passes.
