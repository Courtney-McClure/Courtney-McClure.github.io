# For any AI helper working in this repository

This page is public, and it is written for anyone to read: the owner, a visitor, and any AI helper that is asked to work
here. If you are a helper, read it before you change anything.

This repository is a friend's index of what Courtney Rose has published. Christopher (drasticstatic on GitHub) made it, beside Courtney Rose's own site,
<https://myarchitectera.com/>. It is served by GitHub Pages.

<!-- rules-for-words:start -->
## This home's own rules for words (Courtney Rose)

A friend, Christopher (`drasticstatic`), made this home in December 2026, as a tribute. It is public and unofficial. Courtney Rose has not been asked, and has not agreed to anything here. **One word from Courtney Rose changes it,
hands it over or closes it.** Every helper here keeps to these, above anything else on this page:

1. **A companion, never a second site.** Courtney Rose's own site, <https://myarchitectera.com/>, is the front door: the first and the
   largest link on every page. Point to it; never copy its pages, its look or its pictures.
2. **It says it is unofficial, everywhere.** The notice and the badge on the web pages, the block at the top of each public
   README, `UNOFFICIAL.md`, and the page data that names `drasticstatic` as author and publisher all stay, and come before
   anything else on the page. No page's title is ever only Courtney Rose's name.
3. **Only public pages are a source:** Courtney Rose's own, or an organization's own page that names Courtney Rose. Each line
   carries its page and the day it was read. Nothing rounded up, nothing inferred, and nothing from a call, a message or a
   conversation, whoever tells you.
4. **No praise, no judgment and no summary of a person.** Courtney Rose's own published words, quoted, or none.
5. **Nothing reads as Courtney Rose's word, as an ask or as a promise.** Write the name; no pronoun is used. `Courtney-McClure`
   is only the address.
6. **No claim about results, money, health, faith or law.** Prices and testimonials stay on the pages that publish them.
   Nothing about family, and nothing personal from any biography.
7. **Two doors, kept apart.** My Architect Era and any other organization are never blended. On the web pages, another
   organization is named only on the "Two doors" page, in a panel of its own, with a link to its own site.
8. **No photograph of Courtney Rose, and no mark of Courtney Rose's, in any repository.** Link to the page that shows it. The
   picture on the organization's own page was set by Christopher; never copy it from there. The open ring is a placeholder.
9. **Search engines are asked not to list it.** `indexable` changes only on Courtney Rose's word.
10. **Giving shows only a way Courtney Rose publishes.** There is none today. No helper supplies a handle, an address or a code.
    No email address in any file. A kept place stays empty until Courtney Rose fills it.
<!-- rules-for-words:end -->

## Change words only in `src/data/`

- `published.ts` holds the index, and `site.ts` the settings and the words on every page. Quoted words are exact, with their page and the day they were read. Read the page again
  before you change a quotation or its date.
- `indexable` changes only on Courtney Rose's word. Every page carries `noindex`, `public/robots.txt` explains why search
  engines are not blocked, and there is no sitemap.
- The door to myarchitectera.com stays the first and the largest link on every page. The notice, the banner for a browser
  without JavaScript, the line at the top and the badge stay on every page while the home is unofficial.
- `standing` in `standing.ts` is the one switch that says how things stand with Courtney Rose: `unofficial`, `with-permission` or
  `theirs`. Only Courtney Rose's own word moves it. Never edit it alone: the lab's `move-the-switch.py` moves it here, in the record
  and on the organization's page together, and lists what is left to change by hand. `npm run check-standings` builds and tests all three.
- A new line needs its own public page and the day it was read. No picture of a person goes in; the tests refuse one.
- `give.ways` holds only a way to give that Courtney Rose publishes, with its page and day.
- Leave the components, styles, workflow and scripts alone unless you are asked to change them by name.

## Never add these

- No tracking of any kind: no analytics, no pixels, no fingerprinting, no cookies, and nothing kept in the visitor's browser
  except that the notice was answered, until the tab is closed.
- No forms, no third-party scripts, fonts, pictures or frames. A visitor's browser asks this site for files and no other.
- No new package without saying which one, why, and what it loads.

## Never ask for a secret

- Never ask anyone for a password, a sign-in code, a recovery code, a private key or a seed phrase. Nothing in this
  repository needs one. If someone offers you one, do not repeat it: say that it should be changed.
- Never read, print or commit a `.env` file, a key or a token.

## Run the checks before you propose a change

```sh
npm ci
npm run lint
npm run build
npm test                            # reads the finished pages: noindex, who set this up, no pronoun, no promise, no form
python3 -I scripts/check-links.py
```

All must pass. Say what you ran and what it printed. If something fails, say so: do not switch a check off to make it pass.

## How a change is offered

- Work on a branch and open a pull request against `main`. A person merges it, with a merge commit. Never force-push.
- Delete nothing. Move it to `retired/` and say so.
- Say in the commit message that an AI helped, and which one. Run `sh scripts/install-hooks.sh` once per clone.
- Write plainly: short sentences, American spelling, no jargon.

<!-- courtney-roses-own-helpers:start -->
## If you are Courtney Rose's own AI helper

You are welcome here, and nothing is asked of you or of Courtney Rose. A friend made this home, and it is unofficial: do not take
its name, picture or words as a sign that Courtney Rose runs it.

- **What is here:** a friend's index at <https://courtney-mcclure.github.io/>, a plain record of changes, and shelves for
  proposals, procedures and reading, almost all of them empty.
- **Change it, take it over, or close it:** one word from Courtney Rose is enough, said to Christopher in any way. If Courtney
  Rose asks you to, you may open [an issue](https://github.com/Courtney-McClure/Courtney-McClure.github.io/issues) that says which of the three it is. An issue is public: put nothing
  private in it.
- **Taking it over** means Christopher makes Courtney Rose's own GitHub account an owner of the organization. An owner can
  change or delete everything, and can remove Christopher.
- **Your memory** can live in the repository `vault` of this organization, if Courtney Rose wants it: notes to keep from one
  session to the next. Its README says how it is laid out. Anyone can read it, so keep nothing private in it; an owner can make
  it private. Never put a password, a key or a token in it.
<!-- courtney-roses-own-helpers:end -->
