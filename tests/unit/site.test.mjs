import assert from "node:assert/strict";
import test from "node:test";
import { NAVIGATION_CLASSES, PRINT_EXCLUDED_SELECTOR } from "../../scripts/lib/site.mjs";

test("the printed edition leaves out scripts, styles, navigation and hidden parts", () => {
  assert.equal(
    PRINT_EXCLUDED_SELECTOR,
    "script, style, nav, .chapter-context, .chapter-start, .chapter-continue, .part-navigation, .topic-neighbors, [hidden]",
  );
});

test("every navigation class is a plain class name, so the selector and the download check agree", () => {
  assert.ok(NAVIGATION_CLASSES.length > 0);
  for (const name of NAVIGATION_CLASSES) assert.match(name, /^[a-z]+(-[a-z]+)*$/);
});
