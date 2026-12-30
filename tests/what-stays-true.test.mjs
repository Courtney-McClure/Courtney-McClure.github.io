/*
 * Run after the build: `npm run build && npm test`. It reads the finished pages in out/ and stops the publish if a page
 * would pass for Courtney Rose's own, would be listed, or would do something this home promised not to do.
 */
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { doors, groups, READ } from "../src/data/published.ts";
import { site } from "../src/data/site.ts";
import { asked, everyStanding, own, says, standing, theirWords } from "../src/data/standing.ts";

const files = readdirSync("out", { recursive: true });
const pages = files.filter((f) => f.endsWith(".html"));
const read = (f) => readFileSync(path.join("out", f), "utf8");
const words = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[#\w]+;/g, " ")
    .replace(/[\s\u00a0]+/g, " ");
const OWN = "https://myarchitectera.com/";
const MAKER = "https://github.com/drasticstatic";
/* Some promises are only for a home that is still unofficial, or still a friend's. The switch is src/data/standing.ts. */
const whileUnofficial = { skip: standing !== "unofficial" && "the standing has moved on" };

const flat = (line) => `${line.before} ${own.label} ${line.after}`.replace(/\s+/g, " ").replace(/ ([,.])/g, "$1");
const plain = (html) => words(html).replace(/ ([,.])/g, "$1");

test("the one switch: three standings, and each says what is true of it", () => {
  assert.deepEqual(Object.keys(everyStanding), ["unofficial", "with-permission", "theirs"]);
  const { unofficial: now, "with-permission": yes, theirs } = everyStanding;
  assert.match(flat(now.top), /^Unofficial: a friend set this site up, not Courtney Rose\. .* is the real one\. This one is still finding its fit, and one word from Courtney Rose hands it over or takes it down\.$/);
  assert.equal(now.foot, null);
  assert.match(now.title + now.tag, / by a friend \(unofficial\)$/);
  for (const s of [yes, theirs]) {
    assert.equal(s.top, null);
    assert.doesNotMatch(JSON.stringify(s), /unofficial/i);
  }
  assert.match(flat(yes.foot), /^Made by a friend, with Courtney Rose’s permission\./);
  assert.equal(theirs.foot, null);
  assert.doesNotMatch(JSON.stringify(theirs), /friend|permission/i);
});

test("this standing is what every page says: the line at the top, or the line at the foot, never both", () => {
  for (const f of pages) {
    const html = read(f);
    const text = plain(html);
    assert.equal(/class="[^"]*top-line/.test(html), says.top !== null, f);
    assert.equal(text.includes(flat(everyStanding.unofficial.top)), standing === "unofficial", f);
    assert.equal(text.includes(flat(everyStanding["with-permission"].foot)), standing === "with-permission", f);
    assert.equal(html.includes('id="notice"'), standing === "unofficial", f);
    if (standing === "unofficial") assert.ok(html.indexOf("top-line") < html.search(/<a [^>]*class="door/), `${f}: the line comes before the door`);
    else assert.doesNotMatch(text, /unofficial|has not (been asked|agreed)|not by Courtney Rose/i, f);
    if (standing === "theirs") {
      assert.doesNotMatch(html, /<meta name="(author|publisher)"/, f);
      if (theirWords) assert.ok(text.includes(theirWords), f);
    }
  }
});

test("every page is there, and the switch for search is off", () => {
  for (const f of ["index.html", "404.html", ...["published", "doors", "this-home", "give"].map((p) => `${p}/index.html`)]) assert.ok(pages.includes(f), f);
  assert.equal(site.indexable, false);
});

test("every page asks not to be listed, and there is no sitemap", () => {
  for (const f of pages) assert.match(read(f), /<meta name="robots" content="[^"]*noindex/, f);
  assert.deepEqual(files.filter((f) => /sitemap/i.test(f)), []);
  assert.doesNotMatch(read("robots.txt"), /^sitemap:/im);
});

test("every page carries the notice: a labelled dialog, its two answers in order, and the script that opens it", whileUnofficial, () => {
  for (const f of pages) {
    const html = read(f);
    const box = html.match(/<dialog[^>]*id="notice"[\s\S]*?<\/dialog>/)?.[0];
    assert.ok(box, f);
    assert.match(box, /role="alertdialog"/, f);
    assert.match(box, /aria-labelledby="notice-title"/, f);
    assert.match(box, /aria-describedby="notice-words"/, f);
    assert.ok(box.includes(`data-standing="${asked}"`), f);
    const said = words(box);
    assert.match(said, /made by a friend, Christopher \( ?drasticstatic ?on GitHub\), not by Courtney Rose/, f);
    assert.ok(said.includes(site.notice.stands), f);
    assert.match(said, /The real front door is Courtney Rose’s own site/, f);
    assert.ok(said.includes(site.notice.word), f);
    const go = box.indexOf(site.notice.go);
    assert.ok(go > 0 && go < box.indexOf(site.notice.ok), `${f}: the way to Courtney Rose's own site comes first`);
    assert.ok(html.indexOf("showModal") > html.indexOf("</dialog>") && html.indexOf("showModal") < html.indexOf("<main"), f);
  }
});

test("without JavaScript the same words stand as a banner, and the badge is on every page", whileUnofficial, () => {
  for (const f of pages) {
    const strip = read(f).split('<dialog id="notice"')[0];
    assert.ok(words(strip).includes(site.notice.stands), f);
    assert.match(words(strip), /This is not Courtney Rose’s own site/, f);
    assert.ok(strip.includes(`<a href="${OWN}">`), f);
    assert.match(strip, /data-notice-open/, f);
    assert.ok(strip.includes(site.notice.badge), f);
  }
});

test("the door to Courtney Rose's own site comes before anything of ours on every page", () => {
  for (const f of pages) {
    const html = read(f);
    const door = html.search(/<a [^>]*class="door"/);
    assert.ok(door > 0 && html.slice(door, door + 200).includes(OWN), f);
    assert.ok(door < html.indexOf("<header") && door < html.indexOf("<h1"), f);
  }
});

test("the bar at the foot: Courtney Rose's own site first, the page's two round buttons, and the whole list of what is kept", () => {
  const scripts = ["src/notice/notice.js", "src/bar/bar.js", "public/nav/nav.js"].map((f) => readFileSync(f, "utf8")).join("\n");
  if (standing === "unofficial") assert.deepEqual([...scripts.matchAll(/KEY = "([^"]+)"/g)].map((m) => m[1]), site.bar.keeps.map((k) => k.key));
  else assert.deepEqual(site.bar.keeps, []);
  assert.doesNotMatch(scripts, /localStorage|document\.cookie|fetch\(|sendBeacon|XMLHttpRequest/);
  assert.match(read("nav/nav.js"), /Back to the top[\s\S]*To the foot of the page/);
  for (const f of pages) {
    const html = read(f);
    assert.ok(html.includes("/nav/nav.js"), f);
    const bar = html.match(/<aside id="bar"[\s\S]*?<\/aside>/)?.[0] ?? "";
    assert.equal(bar.match(/<a [^>]*href="([^"]+)"/)?.[1], OWN, f);
    const box = html.match(/<dialog id="around"[\s\S]*?<\/dialog>/)?.[0] ?? "";
    for (const part of ['data-rail-to="top"', 'data-rail-to="foot"', ...(site.bar.keeps.length ? ["data-bar-forget"] : []), "data-bar-close"]) assert.ok(box.includes(part), `${f}: ${part}`);
    for (const { key } of site.bar.keeps) assert.ok(box.includes(key), `${f}: ${key}`);
  }
});

test("no title is only a person's name, and every one says how the home stands", () => {
  assert.notEqual(site.title, site.about);
  for (const f of pages) assert.ok(read(f).match(/<title>([^<]*)<\/title>/)[1].endsWith(site.title + says.tag), f);
});

test("for programs: the author and the publisher are drasticstatic, and Courtney Rose is only what the site is about", { skip: standing === "theirs" && "nobody is named once the keys are Courtney Rose's" }, () => {
  for (const f of pages) {
    const html = read(f);
    assert.match(html, /<meta name="author" content="Christopher \(drasticstatic on GitHub\), a friend(\. Not Courtney Rose|, with Courtney Rose’s permission)\."/, f);
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    assert.equal(blocks.length, 1, f);
    for (const role of ["author", "creator", "publisher"]) assert.equal(blocks[0][role].url, MAKER, `${f}: ${role}`);
    assert.deepEqual(blocks[0].about, { "@type": "Person", name: "Courtney Rose", sameAs: [OWN] }, f);
  }
  for (const f of ["humans.txt", "llms.txt"]) {
    assert.equal(/unofficial/i.test(read(f)), (process.env.FILES_STAND_AT ?? standing) === "unofficial", f);
    assert.ok(read(f).includes(OWN) && read(f).includes("drasticstatic"), f);
  }
  for (const f of ["UNOFFICIAL.md", "AGENTS.md"]) assert.ok(existsSync(f), f);
});

test("no pronoun is guessed, nothing is claimed as Courtney Rose's word, and nothing is promised", () => {
  for (const f of pages) {
    const said = words(read(f)).replaceAll("has not agreed to anything", "");
    assert.doesNotMatch(said, /\b(she|her|hers|he|him|his)\b/i, f);
    assert.doesNotMatch(said, /\bagreed\b|partnered|approved|\bofficial\b|coming soon|stay tuned|under construction/i, f);
  }
});

test("no praise of ours, and no summary of a life: this is an index, not a CV", () => {
  for (const f of pages) assert.doesNotMatch(words(read(f)), /\b(rising|inspiring|amazing|leading|visionary|talented|expert|pioneer\w*|passionate|renowned)\b|\bCV\b|curriculum/i, f);
});

test("no figure of money, no family, no email address, no telephone number", () => {
  for (const f of pages) {
    assert.doesNotMatch(words(read(f)), /[$€£]\s?\d|\d%|\b(mother|arrest\w*|children|husband)\b/i, f);
    assert.doesNotMatch(read(f), /mailto:|tel:|[\w.+-]+@[\w-]+\.[a-z]{2,}\b/i, f);
    assert.doesNotMatch(words(read(f)), /\(?\b\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b/, f);
  }
});

test("no photograph, no form, no frame, no cookie", () => {
  assert.deepEqual(files.filter((f) => /\.(jpe?g|webp|avif|png|gif)$/i.test(f)), []);
  for (const f of pages) assert.doesNotMatch(read(f), /<form|<iframe|<input|<img|document\.cookie|localStorage/i, f);
});

test("every line of the index opens a public page, and has the day it was read", () => {
  assert.match(READ.iso, /^\d{4}-\d{2}-\d{2}$/);
  const html = read("published/index.html");
  for (const line of groups.flatMap((g) => g.lines)) {
    assert.match(line.href, /^https:\/\//, line.name);
    assert.ok(html.includes(`href="${line.href}"`), line.name);
  }
  assert.equal((html.match(/class="source"/g) ?? []).length, groups.length);
});

test("two doors, kept apart: the church is named on that page and nowhere else, and in its own panel", () => {
  for (const f of files.filter((f) => /\.(html|txt)$/.test(f))) if (!f.startsWith("doors")) assert.doesNotMatch(read(f), /psanctuary|\bchurch\b/i, f);
  const panels = read("doors/index.html").match(/<section class="panel">[\s\S]*?<\/section>/g) ?? [];
  assert.equal(panels.length, doors.panels.length);
  for (const panel of panels) assert.ok(/myarchitectera/i.test(panel) !== /psanctuary/i.test(panel), "a panel names both");
});

test("giving: a page and a window with the same words, and no way to give that nobody published", () => {
  if (site.give.ways.length === 0) for (const f of pages) assert.ok(words(read(f)).includes(site.give.kept), f);
  for (const way of site.give.ways) assert.ok(way.from && way.read, way.label);
  for (const f of pages) assert.doesNotMatch(read(f), /0x[0-9a-f]{40}|\bbc1[a-z0-9]{20,}|venmo|cash\.app|paypal|ko-fi|patreon/i, f);
});
