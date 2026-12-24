/*
 * The settings of this site, and the words that appear on every page. What Courtney Rose has published is listed in
 * published.ts, beside this file.
 *
 * WHAT THIS SITE IS: a home set up by a friend, Christopher (drasticstatic on GitHub). It is not Courtney Rose's site, and
 * Courtney Rose is not its author or publisher. Courtney Rose's own site is https://myarchitectera.com/.
 * The rules for words are in AGENTS.md. What this home is not is in UNOFFICIAL.md.
 */

const OWN = "https://myarchitectera.com/";

/**
 * How things stand with Courtney Rose. THIS ONE VALUE switches the wording of the notice, the banner and the badge.
 *   "not-asked"  Courtney Rose has not been asked (true on December 24, 2026)
 *   "told"       Courtney Rose knows of this home and has given no answer
 * There is no third value on purpose. If Courtney Rose ever answers, the new line is written in Courtney Rose's own words.
 */
export type Standing = "not-asked" | "told";
export const standing = "not-asked" as Standing;

const STANDS: Record<Standing, string> = {
  "not-asked": "Courtney Rose has not been asked, and has not agreed to anything here.",
  told: "Courtney Rose has been told about this home, and has not agreed to anything here.",
};

export const maker = { name: "Christopher", handle: "drasticstatic", href: "https://github.com/drasticstatic" };

export const site = {
  /** What this site is called. Never only a person's name. */
  title: "A home set up for Courtney Rose by a friend",
  about: "Courtney Rose",
  organization: "Courtney-McClure",
  address: "https://courtney-mcclure.github.io/",
  language: "en-US",
  description:
    "Unofficial. A friend’s index of what Courtney Rose has published, each line traced to its own page. Courtney Rose’s own site is myarchitectera.com.",

  /** false = search engines are asked not to list the site. It changes only on Courtney Rose's own word. */
  indexable: false,

  /** The color family, plum: the lab's paint, not a brand. The whole site is drawn from these six values. */
  tone: {
    primary: "#a3218e",
    deep: "#330a2c",
    mid: "#6f1761",
    tint: "#fcedf9",
    onDark: "#ee9fe0",
    onDarkSoft: "#f8d2f1",
  },

  /** The door to Courtney Rose's own site: the first and the largest link on every page. */
  door: { label: "Go to My Architect Era", above: "Courtney Rose’s own site is not this one. It is here:", address: "myarchitectera.com", href: OWN },

  /** The notice a visitor answers before the page can be used, and the badge that stays afterwards. */
  notice: {
    badge: "Unofficial: set up by a friend",
    title: "This is not Courtney\u00a0Rose’s own site",
    made: ["This home was made by a friend, Christopher (", " on GitHub), not by Courtney Rose."],
    stands: STANDS[standing],
    word: "It is unofficial: a friend’s tribute beside Courtney Rose’s own site. One word from Courtney Rose, and it is changed, handed over or gone.",
    front: "The real front door is Courtney Rose’s own site, myarchitectera.com.",
    go: "Go to Courtney Rose’s own site",
    ok: "I understand, show me this page",
  },

  pages: [
    { href: "/published/", label: "The index", line: "What Courtney Rose has published, each line with its own page." },
    { href: "/doors/", label: "Two doors", line: "Two separate things, each with its own site." },
    { href: "/this-home/", label: "This home", line: "Who made it, what it can hold, and how one word changes or closes it." },
  ],

  front: {
    lead: "This is a friend’s index of what Courtney Rose has published. Every line leads back to the page it came from.",
    picture: "No photograph is shown here. Courtney Rose’s picture is on",
  },

  /** The give page and the give window say the same words. `ways` holds only what Courtney Rose publishes: today, nothing. */
  give: {
    label: "Give",
    title: "Give",
    kept: "No way to give to Courtney Rose is published yet. When Courtney Rose publishes one, it goes here.",
    note: "This site asks for nothing, takes no payment and holds nothing.",
    close: "Close",
    ways: [] as { label: string; href: string; from: string; read: string }[],
  },

  /**
   * The bar that stays at the foot of the screen: the cookie (a drawing; no cookie is set), the way to Courtney Rose's own
   * site, how far down the page one is, and the ways out. How it behaves is in src/bar/bar.js.
   * `keeps` lists everything this site keeps in a visitor's browser, by its real name. Add to it before anything new is kept.
   */
  bar: {
    label: "Always here",
    cookie: "Around this page, and what this site remembers",
    own: "Courtney Rose’s own site",
    links: [
      { label: "The record", href: "https://courtney-mcclure.github.io/changelog-astro-public/" },
      { label: "On GitHub", href: "https://github.com/Courtney-McClure" },
      { label: "How it is made", href: "https://github.com/Courtney-McClure/Courtney-McClure.github.io" },
    ],
    more: "More links to the right",
    back: "More links to the left",
    down: "More below",
    up: "Back to the top",
    title: "Around this page",
    top: "Jump to the top",
    bottom: "Jump to the bottom",
    remembers: "What this site remembers",
    keeps: [{ key: "unofficial-home-notice", text: "That you answered the notice. It is kept in this tab only, and it goes when you close the tab." }],
    kept: "Kept now.",
    notKept: "Not kept now.",
    beside: "The record of changes is a separate set of pages at this address. It keeps its own choices, on this device.",
    sent: "Nothing is sent anywhere. No cookie is set: the cookie in the corner is a drawing.",
    forget: "Forget it, and show the notice again",
    close: "Close",
  },

  notFound: { title: "There is no page at this address", back: "Back to the front page" },

  foot: {
    line: "Nothing here speaks for Courtney Rose. My Architect Era™ is a trademark of Relationship in Rhythm LLC, as myarchitectera.com says.",
    links: [
      { label: "This home on GitHub", href: "https://github.com/Courtney-McClure" },
      { label: "The record of what was done here", href: "https://courtney-mcclure.github.io/changelog-astro-public/" },
      { label: "For AI helpers", href: "/llms.txt" },
    ],
  },

  ui: { skip: "Skip to the page", nav: "Pages", keptFor: "Kept for Courtney Rose" },
};
