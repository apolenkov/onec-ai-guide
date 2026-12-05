#!/usr/bin/env node
// Fails when a PDF, DOCX or PPTX download and its HTML edition disagree on a listed dated fact,
// or when a download is not covered by scripts/download-facts.json.
// Needs pdftotext (poppler-utils) and unzip on PATH.
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ROOT, decodeEntities, listFiles, normalizeText } from "./lib/site.mjs";

const manifest = JSON.parse(await readFile(path.join(ROOT, "scripts/download-facts.json"), "utf8"));

function run(command, args) {
  return execFileSync(command, args, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

function officeText(file, partPattern, paragraphEnd) {
  const parts = run("unzip", ["-Z1", file])
    .split("\n")
    .filter((part) => partPattern.test(part))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  // Runs inside a paragraph are joined without spaces; paragraphs are separated by a newline.
  return parts
    .map((part) => run("unzip", ["-p", file, part]))
    .join("\n")
    .replaceAll(paragraphEnd, "\n")
    .replace(/<[^>]+>/g, "");
}

const extractors = {
  ".html": async (file) => {
    const html = await readFile(path.join(ROOT, file), "utf8");
    return html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ");
  },
  ".pdf": async (file) => run("pdftotext", ["-enc", "UTF-8", file, "-"]),
  ".docx": async (file) => officeText(file, /^word\/document\.xml$/, "</w:p>"),
  ".pptx": async (file) => officeText(file, /^ppt\/slides\/slide\d+\.xml$/, "</a:p>"),
};

async function textOf(file) {
  const extract = extractors[path.extname(file)];
  if (!extract) throw new Error(`no text extractor for ${file}`);
  return normalizeText(decodeEntities(await extract(file)));
}

const errors = [];
const covered = new Set(manifest.archived.files);
let comparisons = 0;

for (const edition of manifest.editions) {
  const htmlText = (await Promise.all(edition.html.map(textOf))).join(" ");
  for (const fact of edition.facts) {
    if (!htmlText.includes(fact)) errors.push(`${edition.html.join(" + ")}: no longer contains "${fact}"; update the list`);
  }
  for (const download of edition.downloads) {
    covered.add(download);
    const text = await textOf(download);
    for (const fact of edition.facts) {
      comparisons += 1;
      if (!text.includes(fact)) errors.push(`${download}: missing "${fact}" from ${edition.html[0]}`);
    }
  }
}

for (const download of await listFiles([".pdf", ".docx", ".pptx"])) {
  if (!covered.has(download)) errors.push(`${download}: not listed in scripts/download-facts.json`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`${comparisons} fact checks passed across ${covered.size} downloads.`);
