## Why

The guide teaches teams to block a release when a required check fails, but its own repository has no automated checks. The order example, the chapter return routes and the downloads are verified by hand. A first-time reader also cannot see from the README what the example proves or how to check the site locally.

## What Changes

- Run automated checks on every pull request and on `main`: script lint, HTML validation, internal links and fragments, download consistency and browser scenarios.
- Cover the order example as a decision table in a real browser, including the no-JavaScript fallback.
- Cover legacy fragments, chapter return routes, narrow screens and the two primary landing routes.
- Open the README with the order example: the request, the agreed rule and the expected outcome of each choice, followed by an English summary, the repository layout and the local commands.
- Publish a security policy with a private reporting channel.
- Fix defects the new checks expose.

## Out of scope

- Rebuilding PDF, DOCX and PPTX from a new source format. The downloads stay committed artifacts; the checks compare the full PDF text and the key facts of DOCX and PPTX with the HTML.
- Blocking pull requests on external links. They are checked on demand with `lychee`.
- Visual redesign.

## Capabilities

### New Capabilities

- `publication-checks`: automated checks that gate every change to the published guide.

### Modified Capabilities

## Impact

Adds `package.json`, development dependencies, `tests/`, `scripts/` and a GitHub Actions workflow. The published URLs, anchors and page behaviour stay the same.
