<!-- unofficial:start -->
> [!IMPORTANT]
> **Unofficial. This is not Courtney Rose's account, site or repository.** A friend, Christopher
> ([drasticstatic](https://github.com/drasticstatic) on GitHub), made it as a tribute, beside Courtney Rose's own site.
> **Courtney Rose has not been asked, and has not agreed to anything here.**
>
> **The real front door is Courtney Rose's own site: <https://myarchitectera.com/>**
>
> It is still finding its fit with what Courtney Rose is doing, and becomes Courtney Rose's only if Courtney Rose takes the keys.
>
> One word from Courtney Rose, and this is changed, handed over or gone. What this home is not: [`UNOFFICIAL.md`](UNOFFICIAL.md).
<!-- unofficial:end -->

<!-- readme-standard: 2026-11-02 -->
<div align="center">

<img src="assets/banner.svg" width="100%" alt="Courtney-McClure.github.io: an open ring of twelve plum strokes with room left at the right. One stroke is bright: this repository.">

# Courtney-McClure.github.io

*A friend's index of what Courtney Rose has published, and a door to myarchitectera.com.*

[![Site](https://img.shields.io/badge/Site-courtney--mcclure.github.io-a3218e?style=flat-square)](https://courtney-mcclure.github.io/)
![Search engines](https://img.shields.io/badge/Search_engines-asked_not_to_list_it-330a2c?style=flat-square)
![Set up](https://img.shields.io/badge/Set_up-2026--12--23-6f1761?style=flat-square)
![For](https://img.shields.io/badge/For-Courtney_Rose-64748b?style=flat-square)

<img src="assets/icons/map-pin.svg" width="16" height="16" alt=""> **You are here:** Courtney-McClure › `Courtney-McClure.github.io` · public · `main` is the working branch

</div>

A friend's tribute, made beside Courtney Rose's own site. One word from Courtney Rose changes it, hands it over or closes it. It is still finding its fit with what Courtney Rose is doing, and becomes Courtney Rose's only if Courtney Rose takes the keys. Nothing here speaks for Courtney Rose.

## <img src="assets/icons/compass.svg" width="24" height="24" alt=""> TL;DR

1. <img src="assets/icons/sprout.svg" width="16" height="16" alt=""> **What this is.** A companion, not a second site for Courtney Rose: a list of pages, videos and profiles Courtney Rose has published, each line leading back to its own page.
2. <img src="assets/icons/users-round.svg" width="16" height="16" alt=""> **Who it is for.** Anyone who looks for Courtney Rose on GitHub. The place to go is [myarchitectera.com](https://myarchitectera.com/).
3. <img src="assets/icons/footprints.svg" width="16" height="16" alt=""> **Do this first.** Go there.

## <img src="assets/icons/pencil-line.svg" width="24" height="24" alt=""> Change the words

The index is in [`src/data/published.ts`](./src/data/published.ts). The settings, the colors and the words on every page are in [`src/data/site.ts`](./src/data/site.ts). Press the pencil on GitHub, change the words
between the quote marks, and commit. Before you do, read the rules in [`AGENTS.md`](./AGENTS.md).

| Setting | Today | What it does |
| --- | --- | --- |
| `indexable` | `false` | search engines are asked not to list the site. It becomes `true` only on Courtney Rose's word |
| `standing`, in `src/data/standing.ts` | `"unofficial"` | **the one switch.** `"unofficial"`: a line at the top of every page, the notice and the badge. `"with-permission"`: one quiet line at the foot instead. `"theirs"`: the foot says only what Courtney Rose wants said. It moves only on Courtney Rose's own word, and `move-the-switch.py` in the home's lab moves it here, in the record and on the organization's page together |
| `asked`, beside it | `"not-asked"` | read only while the home is unofficial. It becomes `"told"` once Courtney Rose knows of this home |
| `READ` (in `published.ts`) | December 24, 2026 | the day every line was read. Read a page again before you change its line |
| `give.ways` | empty | the give page and window show a kept place until Courtney Rose publishes a way to give |
| `tone` | plum | the six colors everything is mixed from, for light and dark. The lab's paint, not a brand |

## <img src="assets/icons/eye.svg" width="24" height="24" alt=""> See it live

Every change to `main` starts a build. Open the [Actions](../../actions) tab to watch it.

- **A green tick** means the change is live at [courtney-mcclure.github.io](https://courtney-mcclure.github.io/).
- **A red cross** means a check stopped the build. Nothing breaks: the site that was live stays as it was.

## <img src="assets/icons/history.svg" width="24" height="24" alt=""> Undo a change

GitHub keeps every version of every file. That cuts both ways: while this repository is public, anyone can read earlier
versions too, and making it private later does not take back copies already made. So put up only what is fine to stay public.
To go back, open the file, press **History**, copy the old words, and put them back. A helper can use `git revert <commit>`.

## <img src="assets/icons/key-round.svg" width="24" height="24" alt=""> Who keeps it, and how it comes down

Christopher W ([@drasticstatic](https://github.com/drasticstatic)) set it up and looks after it, with his helpers Alfred
(Claude Code) and Littlebird. An owner's seat is kept for Courtney Rose. One word from Courtney Rose changes any page, or takes
it all down: **Settings › Pages › Unpublish site** takes it off the web, and an owner can delete the repository or the
whole organization.

## <img src="assets/icons/shield-check.svg" width="24" height="24" alt=""> What it never does

- No sign-in, cookies, analytics or trackers. No form, no booking and no payment.
- One thing is kept in a visitor's browser, until the tab is closed: that the notice was answered. The cookie in
  the corner is a drawing; it opens a window that shows this one thing and can clear it. A visitor's browser asks no
  other site for anything.
- No copy of any page of Courtney Rose's: short quotations, each with its page. No photograph on the site, and no logo.
- No price, no result, nothing about family. Those stay on the pages that publish them, or stay private.

## <img src="assets/icons/layers.svg" width="24" height="24" alt=""> How it is built

Next.js 16, React 19, Tailwind 4 and TypeScript, written out as plain files and served by GitHub Pages.

```sh
npm ci                              # install, exactly as package-lock.json says
npm run lint
npm run build                       # writes the site to out/
npm test                            # reads the finished pages in out/: what stays true of every one
python3 -I scripts/check-links.py   # every link and file in out/ resolves; nothing loads from elsewhere
```

| Path | What it holds |
| --- | --- |
| [`src/data/published.ts`](./src/data/published.ts) | the index, the two doors, and what this home can hold |
| [`src/data/site.ts`](./src/data/site.ts) | the settings, the links between pages, and the words on every page |
| [`src/app/`](./src/app) | the pages (front, the index, two doors, this home, give), the page for a wrong address, and the styles |
| [`src/components/`](./src/components) | the notice and its badge, the door to myarchitectera.com, the bar at the foot, the open ring and the give window |
| [`src/notice/notice.js`](./src/notice/notice.js) | how the notice behaves. The record and the reading room's window carry the same file |
| [`src/bar/bar.js`](./src/bar/bar.js) | how the bar at the foot behaves: the arrows for links that do not fit, and the cookie's window with the list of what is kept |
| [`public/nav/`](./public/nav) | how far down the page one is, and the two round buttons, up and down: the lab's [shared pattern](https://github.com/drasticstatic/my-template/tree/main/patterns/up-and-down), copied unchanged |
| [`UNOFFICIAL.md`](./UNOFFICIAL.md), [`public/humans.txt`](./public/humans.txt), [`public/llms.txt`](./public/llms.txt) | who made this, said for people and for programs |
| [`src/fonts/`](./src/fonts) | the typeface, its license and where it came from |
| [`tests/`](./tests) | what must stay true of every finished page |
| [`public/robots.txt`](./public/robots.txt) | asks not to be listed, and says why search engines are let in to read that |

## <img src="assets/icons/git-pull-request.svg" width="24" height="24" alt=""> Suggest a change

Noticed something? Open an [issue](../../issues) or a pull request against `main`. Christopher reads them, and a person with the role merges with a merge commit, never a squash. Not on GitHub? Tell Christopher in your own words.

<sub>The front door follows the living [README standard](https://github.com/drasticstatic/my-template/blob/main/README-STANDARD.md). No license has been chosen for this repository. Courtney Rose's name and words are Courtney Rose's. The tab icon is a placeholder the lab drew. The typeface keeps its own license. Icons: Lucide (ISC). Kept by the drasticstatic lab.</sub>
