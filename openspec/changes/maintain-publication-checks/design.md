## Context

`check-links` resolves files and, for HTML targets, ids and `<a name>`. For a Markdown target it stops at the file. GitHub makes anchors for Markdown headings itself, so they are not written in the source.

## Decisions

- **Heading anchors follow GitHub.** The text of an ATX heading loses link targets, inline HTML and code or emphasis marks, is lower-cased, loses every character that is not a letter, mark, number, underscore, hyphen or space, and spaces become hyphens. A repeated heading gets `-1`, `-2` and so on. Lines inside code fences are not headings.
- **Line anchors need the source view.** GitHub shows a Markdown file rendered and scrolls to `#L10` or `#L10-L12` only in its source view, `file.md?plain=1#L10`. That form passes without looking at the length of the file; a bare `#L10` is reported.
- **Same-file fragments are checked.** A link such as `#in-english` inside a Markdown file resolves against that file.
- **Known limits.** Not modelled: setext headings, headings written as raw HTML, headings inside block quotes and list items, underscore emphasis, reference-style links, `:emoji:` in a heading, and anchors written by hand as `<a name>` or `<a id>` in Markdown. A link to such a heading or anchor is reported; the fix is a plainer heading. Only relative links are checked: a full `github.com/.../blob/main/file.md#fragment` address is checked for the file, not for the fragment.
- **The date and the price come from the facts file.** The tests change the first date fact of the briefing edition and the monthly price of the first tariff. They keep the literal subscription terms, because in the HTML those are running text split by markup, and the literal headings and table text, which are structure rather than dated facts.
- **Updates are monthly and grouped.** One pull request per ecosystem per month keeps review work small. `commit-message.prefix` keeps Conventional Commits. The OneScript and BSL Language Server archives are downloaded by script with a checksum, so Dependabot does not update them. A group takes major updates too; a breaking one delays the whole group, and the maintainer then closes the pull request and adds an `ignore` entry for that package.

## Risks and verification

- A slug rule that differs from GitHub reports a valid link. The unit tests cover punctuation, Cyrillic, entities, links in headings, repeated headings and code fences; `npm run check:links` checks the two links to Markdown headings the repository has today.
- Dependabot opens pull requests that the maintainer has to review under `REVIEW.md`. Remove `.github/dependabot.yml` to stop them.
