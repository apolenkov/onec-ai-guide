import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";
import { ROOT } from "../../scripts/lib/site.mjs";

// What the repository pins, and the file that shows it pins that ecosystem.
const PINNED = { "github-actions": ".github/workflows", npm: "package-lock.json" };

/** What is wrong with the Dependabot file for the given ecosystems: missing, not monthly or not grouped. */
function problems(config, ecosystems) {
  const entries = config.split(/^ {2}- /m).slice(1);
  return ecosystems.flatMap((ecosystem) => {
    const entry = entries.find((block) => block.startsWith(`package-ecosystem: ${ecosystem}\n`));
    if (!entry) return [`${ecosystem}: no entry`];
    return [/^\s+interval: monthly$/m.test(entry) ? null : `${ecosystem}: not monthly`, /^\s+groups:$/m.test(entry) ? null : `${ecosystem}: not grouped`].filter(Boolean);
  });
}

test("Dependabot covers every pinned ecosystem, monthly and grouped", async () => {
  const pinned = [];
  for (const [ecosystem, marker] of Object.entries(PINNED)) {
    if (await access(path.join(ROOT, marker)).then(() => true, () => false)) pinned.push(ecosystem);
  }
  assert.deepEqual(pinned, Object.keys(PINNED), "a pinned ecosystem has lost its marker file; update PINNED");
  assert.deepEqual(problems(await readFile(path.join(ROOT, ".github/dependabot.yml"), "utf8"), pinned), []);
});

test("a missing, daily or ungrouped ecosystem is reported", () => {
  const config = [
    "version: 2",
    "updates:",
    "  - package-ecosystem: github-actions",
    "    schedule:",
    "      interval: daily",
    "    groups:",
    "      actions:",
    '        patterns: ["*"]',
    "  - package-ecosystem: npm",
    "    schedule:",
    "      interval: monthly",
    "",
  ].join("\n");
  assert.deepEqual(problems(config, ["github-actions", "npm", "pip"]), ["github-actions: not monthly", "npm: not grouped", "pip: no entry"]);
});
