import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";
import { findProhibited, prohibitedTerms } from "./check-legacy-terms.mjs";

const root = process.cwd();
const origin = new URL(process.argv[2] ?? "http://127.0.0.1:4173");
if (!["localhost", "127.0.0.1", "::1"].includes(origin.hostname)) {
  throw new Error("The crawl origin must be local.");
}

const routeSources = new Map();
function addRoute(raw, source) {
  if (!raw || raw.startsWith("#") || /^(?:mailto:|tel:|javascript:|data:)/i.test(raw)) return;
  let url;
  try {
    url = new URL(raw, "https://nesa.africa");
  } catch {
    return;
  }
  if (!["http:", "https:"].includes(url.protocol) || url.hostname !== "nesa.africa") return;
  const route = url.pathname || "/";
  const sources = routeSources.get(route) ?? new Set();
  sources.add(source);
  routeSources.set(route, sources);
}

const sitemap = await readFile(resolve(root, "public/sitemap.xml"), "utf8");
for (const [, location] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  addRoute(location.replaceAll("&amp;", "&"), "sitemap");
}

for (const [file, source] of [
  ["src/config/siteNavigation.ts", "siteNavigation"],
  ["src/config/navigation.ts", "navigation"],
]) {
  const text = await readFile(resolve(root, file), "utf8");
  for (const [, href] of text.matchAll(/\bhref\s*:\s*["']([^"']+)["']/g)) {
    addRoute(href, source);
  }
}

const publicRoutePaths = await readFile(resolve(root, "src/config/publicRoutePaths.ts"), "utf8");
const privateDeclaration = publicRoutePaths.match(
  /export const PRIVATE_ROUTE_PREFIXES\s*=\s*\[([\s\S]*?)\]\s*as const/,
);
if (!privateDeclaration) throw new Error("PRIVATE_ROUTE_PREFIXES could not be read");
const privatePrefixes = Array.from(
  privateDeclaration[1].matchAll(/"(?:[^"\\]|\\.)*"/g),
  ([literal]) => JSON.parse(literal),
);
if (!privatePrefixes.length) throw new Error("PRIVATE_ROUTE_PREFIXES is empty");

const protectedPrefixes = new Set([
  "/judge", "/judges", "/judges-arena", "/icon-jury", "/nrc", "/nrrc", "/olc",
]);
const protectedAliases = new Set([
  "/jury", "/judgeapply", "/judge-apply", "/judge-application-form",
  "/judge-status", "/judge-verify", "/judge-signup",
]);
function routeClass(route) {
  if (route === "/admin" || route.startsWith("/admin/")) return "ADMIN-ONLY";
  if (protectedAliases.has(route) || [...protectedPrefixes].some(
    prefix => route === prefix || route.startsWith(prefix + "/"),
  )) return "PROTECTED";
  const privatePrefix = privatePrefixes.find(
    prefix => route === prefix || route.startsWith(prefix + "/"),
  );
  if (!privatePrefix) return "PUBLIC";
  return "AUTHENTICATED-ONLY";
}

const routeRows = [...routeSources.entries()]
  .map(([route, sources]) => ({ route, sources: [...sources].sort().join("|"), class: routeClass(route) }))
  .sort((left, right) => left.route.localeCompare(right.route));
const csv = value => `"${String(value ?? "").replace(/[ \t]+$/gm, "").replaceAll('"', '""')}"`;
const encodeCsv = (headers, rows) =>
  [headers.map(csv).join(","), ...rows.map(row => headers.map(key => csv(row[key])).join(","))].join("\n") + "\n";

const approvedCopy = [
  /\b(?:No|There is no) public voting in 2026[.!]?/gi,
  /\bNo AGC or Afri-Gold Coin voting[.!]?/gi,
  /\bNo public physical gala, ticket sale, corporate table or public venue is currently authorised[.!]?/gi,
  /\bSponsorship does not secure nominations, shortlist positions, judging access, awards or favourable editorial treatment[.!]?/gi,
];
const escapeRegex = text => text.replace(/[.*+?^$|()[\]{}\\]/g, "\\$&");
function visibleMatches(value) {
  const searchable = approvedCopy.reduce(
    (text, approved) => text.replace(approved, match => " ".repeat(match.length)),
    value,
  );
  const foundTerms = new Set(findProhibited(value));
  const matches = [];
  for (const term of prohibitedTerms) {
    if (!foundTerms.has(term)) continue;
    const expression = new RegExp(
      "(?<![\\p{L}\\p{N}])" + escapeRegex(term) + "(?![\\p{L}\\p{N}])",
      "giu",
    );
    for (const match of searchable.matchAll(expression)) {
      const start = Math.max(0, match.index - 45);
      const snippet = value.slice(start, start + 120).replace(/\s+/g, " ").trim().slice(0, 120);
      matches.push({ term, snippet });
    }
  }
  return matches;
}

function fixture(route) {
  const values = {
    slug: "qa-unpublished", id: "qa-unpublished", region: "west-africa",
    regionSlug: "west-africa", country: "nigeria", countrySlug: "nigeria",
    categorySlug: "music-for-education", nomineeId: "qa-unpublished",
    caseId: "qa-unpublished", teamSlug: "qa-unpublished", nrcReference: "qa-unpublished",
    pathwaySlug: "qa-unpublished", token: "qa-unpublished",
  };
  return route.replace(/:([\w]+)\??/g, (_, key) => values[key] ?? "qa-unpublished");
}

const forbiddenHostRules =
  "MAP * ~NOTFOUND,EXCLUDE localhost,EXCLUDE 127.0.0.1,EXCLUDE [::1]";
const browser = await chromium.launch({
  headless: true,
  args: [`--host-resolver-rules=${forbiddenHostRules}`],
});
const crawlRows = [];
const findings = [];
const allNonLocalRequests = new Set();
const screenshotPaths = new Map([
  ["/", "home"],
  ["/nominate", "nominate"],
  ["/awards", "awards"],
  ["/nominees", "nominees"],
  ["/media/gala", "media-gala"],
]);

async function crawlRoute(routeRow) {
  if (routeRow.class !== "PUBLIC") {
    crawlRows.push({
      source: routeRow.sources,
      route: routeRow.route,
      class: routeRow.class,
      status: "not crawled",
      final_url: "",
      rendered_text: "",
      title: "",
      meta: "",
      canonical: "",
      og: "",
      json_ld: "",
      links: "",
      non_local_requests: "",
      console_errors: "",
      failed_requests: "",
      note: "Authenticated/admin/protected route; not crawled.",
    });
    return;
  }

  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  const nonLocalRequests = new Set();
  const consoleErrors = [];
  const failedRequests = [];
  page.on("console", message => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", error => consoleErrors.push(error.message));
  page.on("requestfailed", request => {
    failedRequests.push(`${request.url()} (${request.failure()?.errorText ?? "failed"})`);
  });
  await page.route("**/*", async requestRoute => {
    const requestUrl = new URL(requestRoute.request().url());
    if (!["http:", "https:"].includes(requestUrl.protocol)) {
      await requestRoute.continue();
    } else if (["localhost", "127.0.0.1", "::1"].includes(requestUrl.hostname)) {
      await requestRoute.continue();
    } else {
      nonLocalRequests.add(requestUrl.origin);
      allNonLocalRequests.add(requestUrl.origin);
      await requestRoute.abort();
    }
  });

  const testPath = fixture(routeRow.route);
  let response = null;
  let navigationError = "";
  try {
    response = await page.goto(new URL(testPath, origin).href, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    await page.waitForTimeout(700);
  } catch (error) {
    navigationError = error instanceof Error ? error.message : String(error);
  }

  const snapshot = await page.evaluate(() => {
    const meta = Array.from(document.querySelectorAll("meta"), node => ({
      name: node.getAttribute("name") ?? "",
      property: node.getAttribute("property") ?? "",
      content: node.getAttribute("content") ?? "",
    }));
    const canonical = Array.from(
      document.querySelectorAll('link[rel="canonical"]'),
      node => node.href,
    );
    const og = meta.filter(item => item.property.startsWith("og:"));
    const jsonLd = Array.from(
      document.querySelectorAll('script[type="application/ld+json"]'),
      node => node.textContent ?? "",
    );
    const links = Array.from(document.querySelectorAll("a[href]"), node => ({
      href: node.href,
      label: (node.getAttribute("aria-label") ?? node.textContent ?? "").trim(),
    }));
    return {
      renderedText: document.body?.innerText ?? "",
      title: document.title,
      meta,
      canonical,
      og,
      jsonLd,
      links,
    };
  });

  const contentToCheck = [
    snapshot.renderedText,
    snapshot.title,
    ...snapshot.meta.map(item => `${item.name} ${item.property} ${item.content}`),
    ...snapshot.canonical,
    ...snapshot.jsonLd,
  ];
  for (const content of contentToCheck) {
    for (const match of visibleMatches(content)) {
      findings.push({
        route: routeRow.route,
        term: match.term,
        snippet: match.snippet,
        source_file: "",
      });
    }
  }

  const screenshotName = screenshotPaths.get(routeRow.route);
  if (screenshotName && !navigationError) {
    await mkdir(resolve(root, "docs/evidence/screenshots/desktop"), { recursive: true });
    await page.screenshot({
      path: resolve(root, `docs/evidence/screenshots/desktop/${screenshotName}.png`),
      animations: "disabled",
    });
  }

  crawlRows.push({
    source: routeRow.sources,
    route: routeRow.route,
    class: routeRow.class,
    status: response?.status() ?? "navigation error",
    final_url: page.url(),
    rendered_text: snapshot.renderedText,
    title: snapshot.title,
    meta: JSON.stringify(snapshot.meta),
    canonical: JSON.stringify(snapshot.canonical),
    og: JSON.stringify(snapshot.og),
    json_ld: JSON.stringify(snapshot.jsonLd),
    links: JSON.stringify(snapshot.links),
    non_local_requests: JSON.stringify([...nonLocalRequests]),
    console_errors: JSON.stringify(consoleErrors),
    failed_requests: JSON.stringify(failedRequests),
    note: navigationError,
  });
  await page.close();
}

try {
  for (const routeRow of routeRows) await crawlRoute(routeRow);

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.route("**/*", async requestRoute => {
    const requestUrl = new URL(requestRoute.request().url());
    if (!["http:", "https:"].includes(requestUrl.protocol) ||
        ["localhost", "127.0.0.1", "::1"].includes(requestUrl.hostname)) {
      await requestRoute.continue();
    } else {
      allNonLocalRequests.add(requestUrl.origin);
      await requestRoute.abort();
    }
  });
  await mkdir(resolve(root, "docs/evidence/screenshots/mobile"), { recursive: true });
  for (const [route, name] of screenshotPaths) {
    await mobile.goto(new URL(route, origin).href, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    await mobile.waitForTimeout(700);
    await mobile.screenshot({
      path: resolve(root, `docs/evidence/screenshots/mobile/${name}.png`),
      animations: "disabled",
    });
  }
  await mobile.close();
} finally {
  await browser.close();
}

await mkdir(resolve(root, "docs/evidence"), { recursive: true });
await writeFile(
  resolve(root, "docs/evidence/route-crawl.csv"),
  encodeCsv([
    "source", "route", "class", "status", "final_url", "rendered_text", "title",
    "meta", "canonical", "og", "json_ld", "links", "non_local_requests",
    "console_errors", "failed_requests", "note",
  ], crawlRows),
);
await writeFile(
  resolve(root, "docs/evidence/rendered-legacy-findings.csv"),
  encodeCsv(["route", "term", "snippet", "source_file"], findings),
);

const publicCount = routeRows.filter(row => row.class === "PUBLIC").length;
const notCrawledCount = routeRows.length - publicCount;
console.log(`routes=${routeRows.length} public_crawled=${publicCount} not_crawled=${notCrawledCount}`);
console.log(`rendered_legacy_findings=${findings.length} non_local_hosts=${allNonLocalRequests.size}`);
if (allNonLocalRequests.size) {
  console.error("Non-local request attempts:", [...allNonLocalRequests].join(", "));
  process.exitCode = 1;
}
