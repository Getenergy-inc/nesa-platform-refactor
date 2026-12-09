import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { CORRECTION_REDIRECTS, PUBLIC_CORRECTION_ROUTES } from "../../src/config/publicRoutePaths";
import { SITE_ORIGIN } from "../../src/config/siteOrigin";
import { DEFAULT_OFFICIAL_NOMINATION_FORM_URL, getConfiguredNominationFormUrl } from "../../src/config/nomination/officialNominationUrl";

type InventoryLine = Record<string, string>;

// RFC 4180 quoted fields, including escaped quotes and embedded newlines.
function parseCsv(csv: string): InventoryLine[] {
  const records: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < csv.length; i++) {
    const char = csv[i];
    if (char === '"' && csv[i + 1] === '"' && quoted) {
      field += '"';
      i++;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (!quoted && (char === "," || char === "\n")) {
      row.push(field.replace(/\r$/, ""));
      field = "";
      if (char === "\n") {
        records.push(row);
        row = [];
      }
    } else {
      field += char;
    }
  }
  if (quoted) throw new Error("Unclosed CSV field");
  if (row.length || field) records.push([...row, field]);
  const [headers, ...rows] = records;
  return rows.filter(fields => fields.some(Boolean)).map(fields => Object.fromEntries(headers.map((key, i) => [key, fields[i] ?? ""])));
}

const inventory = parseCsv(readFileSync(resolve("docs/audit/route-inventory.csv"), "utf8").replace(/^\uFEFF/, ""));
const permanentRedirects = new Map<string, string>([
  ...CORRECTION_REDIRECTS,
  ["/awards/csr-education", "/awards/categories?q=CSR"],
  ["/awards/digital-voices", "/awards/influencers-education-impact/social-media"],
  ["/awards/global-partnerships", "/awards/platinum-certificate-categories/international-education"],
  ["/nominees/gold-special-recognition", "/awards/influencers-education-impact"],
  ["/nominees/gold-special-recognition/music-for-education", "/awards/influencers-education-impact/music"],
]);
const expectedForm = getConfiguredNominationFormUrl(process.env.VITE_NOMINATION_FORM_URL) ?? DEFAULT_OFFICIAL_NOMINATION_FORM_URL;
if (process.env.VITE_NOMINATION_FORM_URL && !getConfiguredNominationFormUrl(process.env.VITE_NOMINATION_FORM_URL)) {
  throw new Error("VITE_NOMINATION_FORM_URL is invalid.");
}

const segments: Record<string, string> = {
  tier: "africa-education-icon", region: "west-africa", regionSlug: "west-africa",
  country: "nigeria", countrySlug: "nigeria", categorySlug: "music-for-education",
};
function fixture(path: string): string {
  if (path === "*" || path === "/*") return "/qa-route-that-does-not-exist";
  return path.replace(/:([\w]+)\??/g, (_, parameter) => segments[parameter] ?? "qa-unpublished");
}
function publicDestination(relative: string, origin: string) {
  const url = new URL(relative, origin);
  if (url.origin !== origin) throw new Error("The expected target must remain within the preview.");
  return url;
}

test.beforeEach(async ({ page, baseURL }) => {
  const previewOrigin = new URL(baseURL!).origin;
  await page.context().route("**/*", route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === previewOrigin && ["GET", "HEAD"].includes(request.method()) &&
        !/^\/(?:rest|auth|functions|storage|api)\/v1(?:\/|$)/.test(url.pathname)) return route.continue();
    return route.abort();
  });
});

async function assertPublicCopy(page: Page) {
  const { findProhibited } = await import("../../scripts/check-legacy-terms.mjs");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('meta[name="description"]')).toHaveCount(1);
  const out = await page.evaluate(() => ({
    text: document.body.innerText,
    title: document.title,
    metadata: Array.from(document.querySelectorAll("meta[name=description], meta[property^='og:'], meta[name^='twitter:']"))
      .map(node => node.getAttribute("content") || ""),
    canonicals: Array.from(document.querySelectorAll<HTMLLinkElement>("link[rel=canonical]"), link => link.href),
    jsonLd: Array.from(document.querySelectorAll("script[type='application/ld+json']"), node => node.textContent || ""),
  }));
  expect(out.title.trim()).not.toBe("");
  expect(out.canonicals).toHaveLength(1);
  expect(new URL(out.canonicals[0]).origin).toBe(SITE_ORIGIN);
  const values = [out.text, out.title, ...out.metadata, ...out.jsonLd];
  for (const value of values) {
    expect(value).not.toMatch(/lovable\.app/i);
    const content = value.replace(/https?:\/\/[^\s"<>]+/g, "");
    expect(findProhibited(content), "unapproved visible or metadata terms").toEqual([]);
  }
  for (const raw of out.jsonLd) {
    const nodes: unknown[] = [JSON.parse(raw)];
    while (nodes.length) {
      const node = nodes.pop();
      if (!node || typeof node !== "object") continue;
      const entries = Object.entries(node);
      for (const [name, value] of entries) {
        expect(name).not.toMatch(/^(?:offers?|price(?:Currency)?|eventAttendanceMode|eventStatus|venue|ticket(?:ing)?|publicVoting)$/i);
        if (name === "@type") expect(String(value)).not.toMatch(/\b(?:\w*Event|Offer)\b/);
        if (value && typeof value === "object") nodes.push(value);
      }
    }
  }
}

async function assertNominationLinks(page: Page) {
  const nominees = await page.locator("a[href]").evaluateAll(anchors => anchors.map(node => {
    const anchor = node as HTMLAnchorElement;
    return {
      href: anchor.href,
      label: anchor.getAttribute("aria-label") ?? anchor.textContent ?? "",
      original: anchor.dataset.nominationOriginalHref,
      guide: anchor.dataset.preserveNominationRoute === "true",
    };
  }));
  for (const { href, label, original, guide } of nominees) {
    if (guide || /school|guidelines?|nominee directory|awards categor|choose/i.test(label)) continue;
    const isCta = original || /^\s*(?:(?:Submit|Start|Make)\s+(?:an? |your )?Nomination\b|Nominate(?:\s+(?:now|an? |someone|here|for|in this|today))?\s*$)/i.test(label);
    if (isCta) expect(href, "nomination CTA href").toBe(expectedForm);
  }
}

for (const [index, row] of inventory.entries()) {
  if (!row.route) throw new Error("Empty route in inventory row " + (index + 2));
  const path = fixture(row.route);
  test("inventory " + (index + 2) + " " + row.route, async ({ page, request, baseURL }) => {
    const origin = new URL(baseURL!).origin;
    const fixedTarget = permanentRedirects.get(path);
    const statedTarget = row.redirect_target?.startsWith("/") ? fixture(row.redirect_target) : "";
    const response = await request.get(path, { maxRedirects: 0 });
    if (fixedTarget) {
      expect(response.status()).toBe(301);
      expect(new URL(response.headers().location, origin).href).toBe(publicDestination(fixedTarget, origin).href);
      return;
    }
    if (row.route === "*" || row.route === "/*") {
      expect(response.status()).toBe(404);
      return;
    }
    const expected = statedTarget ? publicDestination(statedTarget, origin) : null;
    const status = response.status();
    if ([301, 302, 307, 308].includes(status)) {
      const actual = new URL(response.headers().location, origin);
      expect(actual.origin).toBe(origin);
      if (expected) expect(actual.href).toBe(expected.href);
      else expect(row.public_private, "unrecorded redirect").toBe("private");
      return;
    }
    expect(status).toBe(200);
    await page.goto(path);
    if (expected) await expect(page).toHaveURL(expected.href);
    if (row.public_private === "public" && !row.route.includes(":") && !expected) {
      await expect(page.locator("body")).not.toContainText("This page could not be found.");
      await assertPublicCopy(page);
      await assertNominationLinks(page);
    }
  });
}

for (const [from, to] of permanentRedirects) {
  test("permanent redirect " + from, async ({ request, baseURL }) => {
    const result = await request.get(from, { maxRedirects: 0 });
    expect(result.status()).toBe(301);
    expect(new URL(result.headers().location, baseURL).href).toBe(new URL(to, baseURL).href);
  });
}

for (const path of PUBLIC_CORRECTION_ROUTES) {
  test("public evidence " + path, async ({ page }, testInfo) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("body")).not.toContainText("This page could not be found.");
    await assertPublicCopy(page);
    await assertNominationLinks(page);
    const filename = path === "/" ? "home" : path.slice(1).replaceAll("/", "__");
    await page.screenshot({
      path: resolve("docs/evidence/screenshots", testInfo.project.name, filename + ".png"),
      animations: "disabled",
    });
  });
}

test("nominees shows public status without counters", async ({ page }) => {
  await page.goto("/nominees");
  await expect(page.locator("main")).toContainText("No authorised records are available in this section yet.");
  await expect(page.locator("main")).not.toContainText(/\b(?:\d[\d,.+]*\s+(?:verified\s+)?nominees|nomination count|total nominations|total nominees)\b/i);
});

test("registration is by invitation", async ({ page }) => {
  await page.goto("/register");
  await expect(page.getByRole("main")).toContainText("Account creation is by invitation.");
  await expect(page.getByRole("main").locator("form")).toHaveCount(0);
  await expect(page.getByRole("main").getByRole("combobox")).toHaveCount(0);
});

test("skip link moves keyboard focus to main content", async ({ page }) => {
  await page.goto("/contact");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await skip.focus();
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("canonical public titles and descriptions are unique", async ({ page }) => {
  test.setTimeout(300_000);
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  for (const path of PUBLIC_CORRECTION_ROUTES) {
    await page.goto(path);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    const title = (await page.title()).trim();
    const description = (await page.locator('meta[name="description"]').getAttribute("content"))?.trim();
    expect(title, path + " title").not.toBe("");
    expect(description, path + " description").toBeTruthy();
    expect(titles.get(title), path + " duplicates another title").toBeUndefined();
    expect(descriptions.get(description!), path + " duplicates another description").toBeUndefined();
    titles.set(title, path);
    descriptions.set(description!, path);
  }
});
