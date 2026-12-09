import { readFile, readdir } from "node:fs/promises";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(join(root, "src/config/programme.ts"), "utf8");
const declaration = source.match(/export const PROHIBITED_TERMS\s*=\s*\[([\s\S]*?)\]\s*as const/);
if (!declaration) throw new Error("PROHIBITED_TERMS could not be read");
export const prohibitedTerms = Array.from(declaration[1].matchAll(/"(?:[^"\\]|\\.)*"/g), ([literal]) => JSON.parse(literal));
if (!prohibitedTerms.length) throw new Error("PROHIBITED_TERMS is empty");

const textExtensions = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".json", ".html", ".md", ".txt", ".xml", ".css", ".csv", ".svg", ".webmanifest"]);
const neverRead = /(?:^|[/\\])[^/\\]*(?:obfuscat|\.min\.|\.bundle\.)[^/\\]*$/i;

// Retained historical fixtures, internal keys and machine-readable route aliases.
const exceptions = new Map([
  ["src/config/programme.ts", { reason: "Canonical detection list and legacy configuration names", terms: prohibitedTerms }],
  ["src/test/gala-date-2026.test.ts", { reason: "Historical test filename and legacy compatibility assertions", terms: ["gala"] }],
  ["src/config/nominationWindows2026.ts", { reason: "Historical compatibility terminology in schedule comments", terms: ["gala"] }],
  ["src/data/nominees-2025.ts", { reason: "Historical research source; current publication requires independent approval", terms: ["winner", "finalist", "shortlisted", "gala", "tickets"] }],
  ["src/constants/agc.ts", { reason: "Historical ledger keys referenced by private reporting", terms: ["AGC", "Afri-Gold Coin"] }],
  ["src/App.tsx", { reason: "Retired-route declarations and private internal component names", routeOnly: true }],
  ["src/config/publicRoutePaths.ts", { reason: "Stable route identifiers for server redirects and canonical paths", routeOnly: true }],
  ["public/_redirects", { reason: "Legacy route spellings retained for redirects", routeOnly: true }],
  ["public/robots.txt", { reason: "Crawler directives list retired and private route paths", routeOnly: true }],
  ["public/sitemap.xml", { reason: "Stable canonical URL for the online programme", routeOnly: true }],
]);

const approvedCopy = [
  /\b(?:No|There is no) public voting in 2026[.!]?/gi,
  /\bNo AGC or Afri-Gold Coin voting[.!]?/gi,
  /\bNo public physical gala, ticket sale, corporate table or public venue is currently authorised[.!]?/gi,
  /\bSponsorship does not secure nominations, shortlist positions, judging access, awards or favourable editorial treatment[.!]?/gi,
];

const escapeRegex = text => text.replace(/[.*+?^$|()[\]{}\\]/g, "\\$&");
const patterns = prohibitedTerms.map(term => ({
  term,
  regex: new RegExp("(?<![\\p{L}\\p{N}])" + escapeRegex(term) + "(?![\\p{L}\\p{N}])", "iu"),
}));

export function findProhibited(text, file = "") {
  const exception = exceptions.get(file);
  for (const approved of approvedCopy) text = text.replace(approved, "");
  if (exception?.routeOnly) text = text.replace(/(?:https?:\/\/[^\s"'<>/]+)?\/[\w:*/.%?&#=+-]+/g, "");
  return patterns.filter(({ term, regex }) => !exception?.terms?.includes(term) && regex.test(text)).map(({ term }) => term);
}

async function walk(dir) {
  const files = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const file = join(dir, item.name);
    if (item.isDirectory() && !neverRead.test(file)) files.push(...await walk(file));
    else if (item.isFile() && !neverRead.test(file) &&
      (textExtensions.has(extname(item.name)) || item.name === "_redirects")) files.push(file);
  }
  return files;
}

export async function scan() {
  const files = [];
  for (const scope of ["src", "public", "locales"]) {
    const dir = join(root, scope);
    try {
      files.push(...await walk(dir));
    } catch (error) {
      if (scope !== "locales" || error.code !== "ENOENT") throw error;
    }
  }
  const findings = [];
  for (const path of files.sort()) {
    const file = relative(root, path).replaceAll("\\", "/");
    const lines = (await readFile(path, "utf8")).split(/\r?\n/);
    lines.forEach((line, index) => {
      for (const term of findProhibited(line, file)) findings.push({ file, line: index + 1, term });
    });
  }
  return { files: files.length, findings };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const { files, findings } = await scan();
  const markdown = process.argv.includes("--markdown");
  const summary = files + " files scanned, " + findings.length + " unapproved matches.";
  if (markdown) {
    console.log("# Legacy-term report\n\n" + summary + "\n\n| Path | Line | Term |\n| --- | ---: | --- |");
    for (const { file, line, term } of findings) console.log("| " + file + " | " + line + " | " + term + " |");
  } else {
    for (const { file, line, term } of findings) console.log(file + ":" + line + " [" + term + "]");
    console.log(summary);
  }
  if (findings.length) process.exitCode = 1;
}
