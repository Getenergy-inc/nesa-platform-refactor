import { appendFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { chromium } from "@playwright/test";

const require = createRequire(import.meta.url);
const axeScript = require.resolve("axe-core/axe.min.js");
const phase = process.argv[2];
const origin = process.argv[3];
const output = "docs/evidence/axe-results.csv";
const routes = [
  "/",
  "/awards",
  "/awards/categories",
  "/nominate",
  "/nominees",
  "/timeline",
  "/media/gala",
  "/contact",
  "/policies",
  "/faqs",
  "/login",
  "/register",
];
const loopbackHosts = new Set(["localhost", "127.0.0.1", "::1"]);
const viewports = [
  { name: "desktop", width: 1366, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];
const header = [
  "phase",
  "route",
  "viewport",
  "violations_count",
  "impact",
  "id",
  "description",
  "target",
  "help",
  "help_url",
  "non_local_request_count",
].join(",");

if (!["before", "after"].includes(phase) || !origin) {
  throw new Error("Usage: node scripts/axe-audit.mjs <before|after> <preview-origin>");
}

const preview = new URL(origin);
if (preview.hostname !== "127.0.0.1" || preview.protocol !== "http:") {
  throw new Error("Axe audit requires an isolated local HTTP preview at 127.0.0.1.");
}

function csv(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

const browser = await chromium.launch({ headless: true });
const rows = [];

try {
  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
    const page = await context.newPage();
    let nonLocalHosts = new Set();
    await page.route("**/*", (route) => {
      const requestUrl = new URL(route.request().url());
      if (requestUrl.origin === preview.origin) return route.continue();
      if (!loopbackHosts.has(requestUrl.hostname)) nonLocalHosts.add(requestUrl.hostname);
      return route.abort();
    });

    for (const route of routes) {
      nonLocalHosts = new Set();
      const response = await page.goto(new URL(route, preview).href, { waitUntil: "domcontentloaded" });
      if (response?.status() !== 200) {
        throw new Error(`${route} returned ${response?.status() ?? "no response"} at ${viewport.name}.`);
      }
      await page.waitForTimeout(500);
      await page.addScriptTag({ path: axeScript });
      const results = await page.evaluate(async () => window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"],
        },
      }));
      const violationCount = results.violations.reduce((total, violation) => total + violation.nodes.length, 0);

      if (results.violations.length === 0) {
        rows.push([
          phase, route, viewport.name, 0, "", "NONE", "", "", "", "",
          nonLocalHosts.size,
        ].map(csv).join(","));
      } else {
        for (const violation of results.violations) {
          for (const node of violation.nodes) {
            rows.push([
              phase,
              route,
              viewport.name,
              violationCount,
              violation.impact,
              violation.id,
              violation.description,
              node.target.join(" | "),
              violation.help,
              violation.helpUrl,
              nonLocalHosts.size,
            ].map(csv).join(","));
          }
        }
      }
    }

    await context.close();
  }
} finally {
  await browser.close();
}

if (!existsSync(output)) appendFileSync(output, `${header}\n`);
appendFileSync(output, `${rows.join("\n")}\n`);
console.log(`${phase}: ${rows.length} axe result rows written to ${output}`);
