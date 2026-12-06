<!-- review-core:start -->

# Review guidelines

Use the review rules from the default branch. Mark a finding `Pre-existing` if the issue was already present in the base revision before the change.

Assign a reviewer in a fresh context, separate from the author. Have Claude review work by other agents. For work by Claude, use Codex if it is permitted to access the data; otherwise use a fresh Claude context.
The reviewer reports findings and the author makes corrections. On a follow-up review, examine the diff since the last reviewed revision.
Allow at most three review rounds. After the third unsuccessful attempt to fix a finding, stop and ask the owner.

Reserve `blocker` and `major` for problems that occur during normal use or an ordinary edit. Deliberately bypassing the project's own tests, such as wrapping a line in `if (false)` or intentionally breaking the code, does not count as a finding. Mention it in at most one line for information.

For each finding, give its severity (`blocker`, `major`, `minor`, or `nit`), `file:line`, the defect, and its impact. Label the evidence as a run or reasoning. End with a verdict.

<!-- project-checks -->

## Project checks

Run `npm run check`; it runs every CI check except the 1C job. When `examples/order-address/` changes, also run `oscript examples/order-address/test.os`. Open the changed page with `npm run serve` and follow its navigation to the next chapter and back. When a dated fact changes, check that the HTML, the downloads and `scripts/download-facts.json` change together.
