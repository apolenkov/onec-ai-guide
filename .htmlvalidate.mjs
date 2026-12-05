import { defineConfig } from "html-validate";

export default defineConfig({
  extends: ["html-validate:recommended"],
  rules: {
    // Lowercase <!doctype html> and self-closed void elements are valid HTML; these rules only enforce a style.
    "doctype-style": "off",
    "void-style": "off",
    // Scrollable tables use <div role="region" aria-labelledby tabindex="0">, the accessible scroll-container pattern.
    "prefer-native-element": ["error", { exclude: ["region"] }],
    // Chapter anchors are slugs of Russian headings such as "1с-напарник"; HTML allows ids that start with a digit.
    "valid-id": ["error", { relaxed: true }],
  },
});
