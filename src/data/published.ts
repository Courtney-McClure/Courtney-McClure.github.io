/*
 * The index: what Courtney Rose has published, and nothing about Courtney Rose beyond that. Words between quotation marks are
 * copied exactly from the page the line opens. No price, no result, no summary of our own. Read a page again before you
 * change its line or its day.
 */
import { standing, unofficial } from "./standing.ts";


export const READ = { day: "December 24, 2026", iso: "2026-12-24" };

export type Line = { name: string; href: string; says?: string; address?: string };

const OWN = "https://myarchitectera.com/";

export const groups: { id: string; title: string; from: { label: string; href: string }; lines: Line[]; after?: Line }[] = [
  {
    id: "pages",
    title: "Pages on myarchitectera.com",
    from: { label: "each page itself", href: OWN },
    lines: [
      { name: "The front page", href: OWN, says: "Hand the robot work to AI. Get your hours back for the work only a human can do." },
      { name: "See it in action", href: `${OWN}see-it/`, says: "Stop laying bricks. Start designing." },
      { name: "The Scorecard", href: `${OWN}scorecard/`, says: "Are you ready for your architect era?" },
      { name: "The Architect Audit", href: `${OWN}audit/`, says: "Find the robot work hiding in your week. Then know exactly what to do about it." },
      { name: "Private Architect Session", href: `${OWN}private-session/`, says: "Leave with an AI employee running on its own." },
      { name: "Team Rollout", href: `${OWN}team-rollout/`, says: "Every person on your team, managing their own AI employees." },
      { name: "Masterclass", href: `${OWN}masterclass/`, says: "Build your first AI employee, step by step." },
      { name: "Say Hello, a call", href: `${OWN}strategy-call/`, says: "Say hello before your audit." },
      { name: "Pre-Audit Call for Teams", href: `${OWN}team-call/`, says: "Let's meet before your team's audit." },
      { name: "Contact", href: `${OWN}contact/`, says: "I read every message myself and reply within 2 business days." },
    ],
  },
  {
    id: "videos",
    title: "Three videos on YouTube",
    from: { label: "the channel", href: "https://www.youtube.com/@courtneyrosemcclure" },
    lines: [
      { name: "From AI Skeptic to an AI Team That Runs My Week", href: "https://www.youtube.com/watch?v=xXH9fdN1z-U" },
      { name: "Productive on Paper and Miserable at Home? YOU are not the problem.", href: "https://www.youtube.com/watch?v=a0E54TR3nEc" },
      { name: "You’re Not Stuck. You’re Settling. Here's What to Do Next.", href: "https://www.youtube.com/watch?v=H7w31Mbxm7I" },
    ],
    after: { name: "Open the whole channel", href: "https://www.youtube.com/@courtneyrosemcclure" },
  },
  {
    id: "profiles",
    title: "Public profiles",
    from: { label: "the links at the foot of myarchitectera.com", href: OWN },
    lines: [
      { name: "YouTube", href: "https://www.youtube.com/@courtneyrosemcclure", address: "@courtneyrosemcclure" },
      { name: "LinkedIn", href: "https://www.linkedin.com/in/courtneyrosemcclure/", address: "in/courtneyrosemcclure" },
      { name: "TikTok", href: "https://www.tiktok.com/@courtneyrosemcclure", address: "@courtneyrosemcclure" },
      { name: "Instagram", href: "https://www.instagram.com/courtneyrosemcclure/", address: "@courtneyrosemcclure" },
      { name: "Facebook", href: "https://www.facebook.com/SCOBYgoddess/", address: "SCOBYgoddess" },
      { name: "Claude", href: "https://claude.ai/u/courtneyrose", address: "claude.ai/u/courtneyrose" },
    ],
  },
];

export const published = {
  title: "What Courtney\u00a0Rose has published",
  lead: "The words in quotation marks are Courtney Rose’s, copied from the page each line opens. Prices, terms and everything else are there.",
  results: { says: "We do not guarantee any specific result, including income, revenue, savings or time saved.", href: OWN },
};

/**
 * Two doors, kept apart. Neither is described as part of the other, here or on any other page of this home, and the second
 * is named on this page only. It is here because the church's own public page names Courtney Rose and links to the first.
 */
export const doors = {
  title: "Two doors, kept apart",
  lead: "These are two separate things. Each has its own site, and this page only points to it.",
  panels: [
    {
      name: "My Architect Era",
      line: "Courtney Rose’s own site. It gives Courtney Rose’s role as “Founder”.",
      open: { label: "Go to myarchitectera.com", href: OWN },
      from: { label: "myarchitectera.com", href: OWN },
    },
    {
      name: "Psanctuary",
      line: "A church, with its own site. It gives Courtney Rose’s roles as “Co-founder”, “Executive Director” and “Board Vice President”.",
      open: { label: "Go to psanctuary.org", href: "https://www.psanctuary.org/" },
      from: { label: "psanctuary.org/about", href: "https://www.psanctuary.org/about" },
    },
  ],
  note: "One word from Courtney Rose takes either panel, or this whole page, away.",
};

export const home = {
  title: "This home",
  lead: {
    unofficial: "Unofficial: a friend’s tribute, made beside Courtney Rose’s own site and before Courtney Rose was asked. Christopher is here to help, not to take over. It is still finding its fit with what Courtney Rose is doing, and becomes Courtney Rose’s only if Courtney Rose takes the keys. All of it is Courtney Rose’s to change, take over or close.",
    "with-permission": "Made by a friend, Christopher, beside Courtney Rose’s own site, and kept with Courtney Rose’s permission. All of it is still Courtney Rose’s to change, take over or close.",
    theirs: "Courtney Rose holds the keys of this home.",
  }[standing],
  holds: {
    title: "What it can hold, if Courtney Rose wants it",
    items: [
      { name: "A record of changes", line: "Every change made to this home, in plain words, with its day.", link: { label: "Open the record", href: "https://courtney-mcclure.github.io/changelog-astro-public/" } },
      { name: "A shelf for proposals", line: "Ideas offered, never asked. It is private." },
      { name: "A memory for Courtney Rose’s own AI helpers", line: "A public folder of plain notes, named vault, where they could write down what to remember from one session to the next. It is Courtney Rose’s to use or not." },
    ] as { name: string; line: string; link?: { label: string; href: string } }[],
  },
  word: {
    title: "What one word does",
    lead: "Courtney Rose, or a helper of Courtney Rose’s, can say it to Christopher in any way, or open an issue on GitHub.",
    items: [
      { name: "“Change this.”", line: "It is changed." },
      { name: "“Hand it over.”", line: "Courtney Rose becomes the owner on GitHub and holds the keys." },
      { name: "“Close it.”", line: "It comes down the same day. No reason is needed." },
      ...(unofficial ? [{ name: "Nothing at all.", line: "It goes on saying that it is unofficial. Silence is never read as a yes." }] : []),
    ],
    link: { label: "Open an issue on GitHub", href: "https://github.com/Courtney-McClure/Courtney-McClure.github.io/issues" },
  },
  shown: {
    title: "What Christopher put on GitHub",
    lines: [
      "The organization’s own page on GitHub shows Courtney Rose’s name, a photograph, a line in Courtney Rose’s words, and links. Christopher put them there. Courtney Rose did not.",
      "The address says Courtney-McClure because the home is meant to be handed over. It is not Courtney Rose’s account.",
    ],
  },
  keeps: {
    title: "What it keeps to",
    items: [
      "Everything here is public, and says first who made it.",
      "Only public pages are a source, each with the day it was read.",
      "Search engines are asked not to list it.",
      "It sells nothing, takes no payment, and has no form, no tracker and no cookie.",
      unofficial ? "Your browser keeps one thing for it, until you close the tab: that you answered the notice." : "Your browser keeps nothing for it.",
    ],
  },
};
