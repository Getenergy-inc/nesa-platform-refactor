import { defineConfig, devices } from "@playwright/test";

const preview = process.env.CORRECTIONS_PREVIEW_URL;
if (!preview) throw new Error("Set CORRECTIONS_PREVIEW_URL to the isolated preview origin.");
const url = new URL(preview);
if (!["http:", "https:"].includes(url.protocol) || url.username || url.password ||
    url.pathname !== "/" || url.search || url.hash || /(^|\.)nesa\.africa$/i.test(url.hostname)) {
  throw new Error("Use an isolated preview origin without credentials, paths, queries or fragments.");
}

export default defineConfig({
  testDir: ".",
  forbidOnly: true,
  reporter: "list",
  retries: 0,
  use: { baseURL: url.origin, reducedMotion: "reduce", serviceWorkers: "block", trace: "off" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1366, height: 900 }, deviceScaleFactor: 1 } },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 } },
  ],
});
