## Context

`check-links` resolves files and, for HTML targets, ids and `<a name>`. For a Markdown target it stops at the file. GitHub makes anchors for Markdown headings itself, so they are not written in the source.

## Decisions

- **Heading anchors follow GitHub.** The text of an ATX heading loses link targets, inline HTML and code or emphasis marks, is lower-cased, loses every character that is not a letter, mark, number, underscore, hyphen or space, and spaces become hyphens. A repeated heading gets `-1`, `-2` and so on. Lines inside code fences are not headings.
- **Line anchors always pass.** GitHub scrolls to `#L10` and `#L10-L12` in any file, as the check already assumes for links to files of the repository.
- **Same-file fragments are checked.** A link such as `#in-english` inside a Markdown file resolves against that file.
- **Known limits.** Setext headings, headings written as raw HTML, underscore emphasis and reference-style links in a heading are not modelled. A heading that needs them is outside the check and a link to it would be reported; the fix then is a plainer heading.
- **The date and the price come from the facts file.** The tests change the first date fact of the briefing edition and the monthly price of the first tariff. They keep the literal subscription terms, because in the HTML those are running text split by markup, and the literal headings and table text, which are structure rather than dated facts.
- **Updates are monthly and grouped.** One pull request per ecosystem per month keeps review work small. `commit-message.prefix` keeps Conventional Commits. The OneScript and BSL Language Server archives are downloaded by script with a checksum, so Dependabot does not update them.

## Risks and verification

- A slug rule that differs from GitHub reports a valid link. The unit tests cover punctuation, Cyrillic, repeated headings, code fences and the two links the repository has today.
- Dependabot opens pull requests that the maintainer has to review under `REVIEW.md`. Remove `.github/dependabot.yml` to stop them.
