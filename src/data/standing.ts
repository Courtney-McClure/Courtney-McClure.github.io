/*
 * How this home stands with Courtney Rose. THE ONE SWITCH is `standing`, below. It has three values:
 *
 *   "unofficial"        today. Courtney Rose did not make this home. A line at the top of every page says so, and a notice comes first.
 *   "with-permission"   Courtney Rose has said yes. The line, the notice and the badge go. One quiet line stands at the foot.
 *   "theirs"            Courtney Rose holds the keys. The foot says only what Courtney Rose wants said (`theirWords`), or nothing.
 *
 * ONLY COURTNEY ROSE'S OWN WORD MOVES IT. The front page and the record hold the same copy of this file, and the first lines of the
 * organization's page on GitHub say the same. Never edit one alone: scripts/move-the-switch.py in the home's lab writes all of them.
 * "Take it all down" is not a value here. It is one word from Courtney Rose at any time, whatever this says.
 */
export type Standing = "unofficial" | "with-permission" | "theirs";
export const standing = "unofficial" as Standing;

/** Read only while the home is unofficial: whether Courtney Rose has been told of it. "told" is not a yes. */
export const asked = "not-asked" as "not-asked" | "told";

/** What Courtney Rose wants said at the foot once the keys are Courtney Rose's. Courtney Rose's own words, or empty: then nothing is said. */
export const theirWords = "";

/** Courtney Rose's own site: the real one, whatever the standing. */
export const own = { href: "https://myarchitectera.com/", label: "myarchitectera.com" };

/** A sentence with a link to Courtney Rose's own site in the middle of it. */
export interface Line {
  before: string;
  after: string;
}

export interface Says {
  /** The line at the top of every page. */
  top: Line | null;
  /** The quiet line at the foot of every page. */
  foot: Line | null;
  title: string;
  /** Said after every title. */
  tag: string;
  description: string;
  /** What this is, in one sentence, under the first heading. */
  lead: string;
}

const LEAD = "A friend’s index of what Courtney Rose has published, each line traced to its own page.";

export const everyStanding: Record<Standing, Says> = {
  unofficial: {
    top: {
      before: "Unofficial: a friend set this site up, not Courtney Rose. Courtney Rose’s own site, ",
      after: ", is the real one. This one is still finding its fit, and one word from Courtney Rose hands it over or takes it down.",
    },
    foot: null,
    title: "A home set up for Courtney Rose by a friend",
    tag: " (unofficial)",
    description: `Unofficial. ${LEAD} Made by a friend, not by Courtney Rose, and still finding its fit. Courtney Rose’s own site is ${own.label}.`,
    lead: LEAD,
  },
  "with-permission": {
    top: null,
    foot: { before: "Made by a friend, with Courtney Rose’s permission. Courtney Rose’s own site is ", after: "." },
    title: "A home set up for Courtney Rose by a friend",
    tag: "",
    description: `${LEAD} Made by a friend, with Courtney Rose’s permission. Courtney Rose’s own site is ${own.label}.`,
    lead: LEAD,
  },
  theirs: {
    top: null,
    foot: null,
    title: "Courtney Rose on GitHub",
    tag: "",
    description: "What Courtney Rose has published, each line with its own page.",
    lead: "What Courtney Rose has published. Every line leads to the page it came from.",
  },
};

export const says = everyStanding[standing];
export const unofficial = standing === "unofficial";

/** The notice's sentence on whether Courtney Rose knows. */
export const stands = {
  "not-asked": "Courtney Rose has not been asked, and has not agreed to anything here.",
  told: "Courtney Rose has been told about this home, and has not agreed to anything here.",
}[asked];
