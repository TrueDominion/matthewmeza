import fs from "node:fs";
import path from "node:path";
import { nav, writing } from "@/content";

/**
 * Articles live in content/writing/<slug>.md and are read at build time.
 * Four front matter fields between --- lines, each a JSON-style double-quoted
 * string, then plain paragraphs separated by blank lines.
 * Anything else throws and names the file, which fails the build.
 */
const DIR = "content/writing";
const FIELDS = ["title", "date", "lever", "summary"] as const;
const SUMMARY_MIN = 40;
const SUMMARY_MAX = 160;

/** Markup the page would print as stray symbols, because the body renders as plain text. */
const MARKUP: [RegExp, string][] = [
  [/^\s*#{1,6}\s/m, "a heading"],
  [/^\s*[-*+]\s/m, "a list"],
  [/^\s*\d{1,2}[.)]\s/, "a numbered list"],
  [/^\s*>/m, "a block quote"],
  [/^\s*(-{3,}|\*{3,}|_{3,})\s*$/m, "a horizontal rule"],
  [/```/, "a code block"],
  [/\[[^\]]*\]\([^)]*\)/, "a link"],
  [/<(\/?[a-z][^>]*|!--)/i, "HTML"],
  [/\*\*[^*]+\*\*/, "bold text"],
];

export type Lever = keyof typeof writing.levers;

export type Article = {
  slug: string;
  /** Site path with a trailing slash. */
  href: string;
  title: string;
  /** Calendar date as written in the file: YYYY-MM-DD. */
  date: string;
  lever: Lever;
  summary: string;
  paragraphs: string[];
};

function parseArticle(file: string): Article {
  const fail = (problem: string): never => {
    throw new Error(`${DIR}/${file}: ${problem}`);
  };

  const slug = file.replace(/\.md$/, "");
  if (slug === file) fail("unexpected file; only <slug>.md files belong in this folder");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    fail("the file name must be lowercase letters, numbers and single hyphens");
  }

  let source = "";
  try {
    // TextDecoder also drops a leading byte order mark.
    source = new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(path.join(process.cwd(), DIR, file)));
  } catch (e) {
    fail(`could not be read as UTF-8 text (${e instanceof Error ? e.message : e})`);
  }

  const lines = source.replace(/\r\n?/g, "\n").split("\n").map((l) => l.trimEnd());
  const end = lines.indexOf("---", 1);
  if (lines[0] !== "---" || end === -1) fail("front matter must open and close with a line of ---");

  const data: Record<string, string> = {};
  for (const line of lines.slice(1, end)) {
    if (!line) continue;
    const [, key = "", raw = ""] = line.match(/^(\w+):\s*(.*)$/) ?? [];
    if (!key) fail(`front matter line is not "field: value": ${line}`);
    if (!(FIELDS as readonly string[]).includes(key)) fail(`unknown front matter field "${key}"`);
    if (key in data) fail(`front matter field "${key}" appears twice`);
    let value: unknown;
    try {
      value = JSON.parse(raw);
    } catch {}
    if (typeof value !== "string") fail(`"${key}" must be a double-quoted string`);
    data[key] = (value as string).trim();
    if (!data[key]) fail(`"${key}" is empty`);
    if (/[\u0000-\u001f\u007f]/.test(data[key])) fail(`"${key}" must be a single line`);
  }
  for (const key of FIELDS) if (!(key in data)) fail(`front matter field "${key}" is missing`);

  const { title, date, lever, summary } = data;
  if (!isCalendarDate(date)) fail(`"date" must be a real date as YYYY-MM-DD, got "${date}"`);
  if (!Object.hasOwn(writing.levers, lever)) {
    fail(`"lever" must be ${Object.keys(writing.levers).join(", ")}, got "${lever}"`);
  }
  const length = [...summary].length;
  if (length < SUMMARY_MIN || length > SUMMARY_MAX) {
    fail(`"summary" must be ${SUMMARY_MIN} to ${SUMMARY_MAX} characters, got ${length}`);
  }

  const paragraphs = lines
    .slice(end + 1)
    .join("\n")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (!paragraphs.length) fail("the body is empty");
  for (const p of paragraphs) {
    for (const [pattern, name] of MARKUP) {
      if (pattern.test(p)) fail(`the body must be plain paragraphs, but this one contains ${name}: "${p.slice(0, 60)}"`);
    }
  }

  return { slug, href: `${writing.href}${slug}/`, title, date, lever: lever as Lever, summary, paragraphs };
}

/** Every article, newest first. An absent or empty folder is an empty list. */
export function getArticles(): Article[] {
  const dir = path.join(process.cwd(), DIR);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => !file.startsWith("."))
    .map(parseArticle)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

/** The site navigation, with Writing before About once there is something to read. */
export function getNav() {
  if (!getArticles().length) return nav;
  const about = nav.findIndex((item) => item.href === "/about/");
  return nav.toSpliced(about, 0, { label: writing.title, href: writing.href });
}

// Dates are calendar days, so they are read and shown in UTC and never shift with the time zone.
const utc = (date: string) => new Date(`${date}T00:00:00Z`);

function isCalendarDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const d = utc(date);
  // The round trip rejects days such as 2026-02-30, which Date would roll into March.
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(date);
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-27" → "27 December 2026" */
export const formatDate = (date: string) => dateFormat.format(utc(date));
