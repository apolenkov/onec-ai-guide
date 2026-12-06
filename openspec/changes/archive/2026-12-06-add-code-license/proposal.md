## Why

The repository carries one license, CC BY 4.0, which covers only the text. It also holds code: a 1C order rule with its OneScript test, browser scripts, publication checks and tests. A reader cannot tell what of this they may reuse as software, and Creative Commons does not recommend its licenses for software. The maintainer decided on 6 December 2026: the code is MIT-licensed and the text stays under CC BY 4.0.

## What Changes

- `LICENSE` states the two parts and gives the MIT text for the code. The CC BY 4.0 legal text moves unchanged to `LICENSE-CC-BY-4.0`: a commit hook of the repository stops a file that grows past 20 000 bytes, and both texts in one file came to more than that.
- The README license section says the same and lists the file types of each part.
- The English summary in the README gets one sentence with the same split.

## Out of scope

- Changing any file other than `LICENSE`, `LICENSE-CC-BY-4.0` and `README.md`: no license headers in source files, no `license` field in `package.json`.
- Relicensing material of other authors that the guide quotes or links to.
- Style sheets and CI workflow files: they stay under CC BY 4.0 with the pages they belong to unless the maintainer says otherwise.

## Capabilities

### New Capabilities

### Modified Capabilities

- `guide-publication`: the repository states which license applies to which files.

## Impact

Documentation only. No page, script, test or download changes.
