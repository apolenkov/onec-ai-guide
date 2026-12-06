## Why

The repository carries one license, CC BY 4.0, which covers only the text. It also holds code: a 1C order rule with its OneScript test, browser scripts, publication checks and tests. A reader cannot tell what of this they may reuse as software, and Creative Commons does not recommend its licenses for software. The maintainer decided on 6 December 2026: the code and build files are MIT-licensed and the text stays under CC BY 4.0. The scope was settled the same day: style sheets, workflows, `package.json`, `package-lock.json` and tool configuration are code and build and fall under MIT; the two JSON files that hold data of the guide, `scripts/download-facts.json` and `examples/order-address/cases.json`, stay under CC BY 4.0. The copyright holder is written as `apolenkov`, as in the other repositories of the maintainer.

## What Changes

- `LICENSE` states the two parts and gives the MIT text for the code; `LICENSE` and `LICENSE-CC-BY-4.0` are the license texts themselves and fall under neither part. The CC BY 4.0 legal text moves unchanged to `LICENSE-CC-BY-4.0`: a commit hook of the repository stops a file that grows past 20 000 bytes, and both texts in one file came to more than that.
- The README license section says the same and lists the file types and the two data files of each part.
- The English summary in the README gets one sentence with the same split.

## Out of scope

- Changing any file other than `LICENSE`, `LICENSE-CC-BY-4.0` and `README.md`: no license headers in source files, no `license` field in `package.json`.
- Relicensing material of other authors that the guide quotes or links to.

## Capabilities

### New Capabilities

### Modified Capabilities

- `guide-publication`: the repository states which license applies to which files.

## Impact

Documentation only. No page, script, test or download changes.
