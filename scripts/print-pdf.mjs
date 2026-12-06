#!/usr/bin/env node
// Reprints the PDF editions that are laid out by the site's own print styles:
//   npm run print:pdf
// The guide PDFs (docs/*.pdf) and the DOCX and PPTX files use a separate document layout that is
// produced outside this repository; npm run check:downloads still compares their text with the HTML.
import { spawn } from "node:child_process";
import { once } from "node:events";
import path from "node:path";
import { chromium } from "@playwright/test";
import { ROOT } from "./lib/site.mjs";

const PRINTED = { "training/briefing.pdf": "training/briefing.html" };
// A port of its own, so the script never prints another site that happens to be running.
const PORT = 8733;

const server = spawn(process.execPath, [path.join(ROOT, "scripts/serve.mjs")], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: ["ignore", "pipe", "inherit"],
});
let browser;
try {
  await Promise.race([
    once(server.stdout, "data"),
    once(server, "exit").then(([code]) => {
      throw new Error(`The preview server stopped with code ${code}; is port ${PORT} in use?`);
    }),
  ]);
  browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [pdf, html] of Object.entries(PRINTED)) {
    await page.goto(`http://127.0.0.1:${PORT}/${html}`, { waitUntil: "networkidle" });
    // The page sets its own size with @page; the edition is printed with backgrounds, as on screen.
    await page.pdf({ path: path.join(ROOT, pdf), preferCSSPageSize: true, printBackground: true });
    console.log(`Printed ${pdf} from ${html}.`);
  }
} finally {
  await browser?.close();
  server.kill();
}
