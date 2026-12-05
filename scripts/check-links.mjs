#!/usr/bin/env node
// Fails when an internal link, image or legacy bookmark points to a missing file or fragment.
// Links to the published site are checked against the local files of the same path.
// External links are not checked here; see CONTRIBUTING.md.
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { ROOT, SITE_URL, decodeEntities, lineOf, listFiles } from "./lib/site.mjs";

const HTML_LINK = /\s(href|src|data-bookmark)\s*=\s*"([^"]*)"/g;
const MARKDOWN_LINK = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const ID = /\s(?:id|name)\s*=\s*"([^"]+)"/g;
const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
const BASE = "http://site.invalid/";

const idCache = new Map();

async function idsOf(file) {
  if (!idCache.has(file)) {
    const html = await readFile(path.join(ROOT, file), "utf8");
    idCache.set(file, new Set(Array.from(html.matchAll(ID), (match) => decodeEntities(match[1]))));
  }
  return idCache.get(file);
}

async function existingFile(relativePath) {
  const info = await stat(path.join(ROOT, relativePath)).catch(() => null);
  if (info?.isDirectory()) return existingFile(path.posix.join(relativePath, "index.html"));
  return info?.isFile() ? relativePath : null;
}

// Blanks out Markdown code so examples are not read as links; newlines stay for line numbers.
function withoutMarkdownCode(text) {
  return text.replace(/```[\s\S]*?```|`[^`\n]+`/g, (code) => code.replace(/[^\n]/g, " "));
}

function linksIn(file, source) {
  const text = file.endsWith(".md") ? withoutMarkdownCode(source) : source;
  const pattern = file.endsWith(".md") ? MARKDOWN_LINK : HTML_LINK;
  const links = Array.from(text.matchAll(pattern), (match) => ({
    raw: decodeEntities(match.at(-1)),
    line: lineOf(text, match.index),
  }));
  // Markdown files may also embed HTML such as <img src>.
  if (file.endsWith(".md")) {
    for (const match of text.matchAll(HTML_LINK)) links.push({ raw: match[2], line: lineOf(text, match.index) });
  }
  return links;
}

/** Returns an error message for a broken internal link, or null. */
async function checkLink(file, raw) {
  let reference = raw;
  let base = new URL(file.split(path.sep).join("/"), BASE);
  if (raw.startsWith(SITE_URL)) {
    reference = raw.slice(SITE_URL.length);
    base = new URL(BASE);
  } else if (EXTERNAL.test(raw)) {
    return null;
  } else if (raw.startsWith("/")) {
    return "root-relative links leave the project site on GitHub Pages";
  }

  const url = new URL(reference, base);
  const targetPath = decodeURIComponent(url.pathname).slice(1) || "index.html";
  const target = await existingFile(targetPath);
  if (!target) return `missing file ${targetPath}`;

  const fragment = decodeURIComponent(url.hash.slice(1));
  if (!fragment || !target.endsWith(".html")) return null;
  return (await idsOf(target)).has(fragment) ? null : `missing fragment #${fragment} in ${target}`;
}

const files = await listFiles([".html", ".md"]);
const errors = [];
let checked = 0;
for (const file of files) {
  const text = await readFile(path.join(ROOT, file), "utf8");
  for (const { raw, line } of linksIn(file, text)) {
    if (!raw || raw === "#") continue;
    checked += 1;
    const error = await checkLink(file, raw);
    if (error) errors.push(`${file}:${line} ${raw}\n  ${error}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\n${errors.length} broken of ${checked} internal links in ${files.length} files.`);
  process.exit(1);
}
console.log(`All ${checked} internal links in ${files.length} files resolve.`);
