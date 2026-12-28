import { readFileSync } from "node:fs";
import path from "node:path";
import Script from "next/script";
import { site } from "@/data/site";

/*
 * The bar that stays at the foot of the screen on every page. Two round buttons at its right end go up to the top of the page and
 * down to its foot; they are the lab's shared pattern, copied unchanged (public/nav). The cookie opens one window: what this site
 * remembers. Courtney Rose's own site is the first link in it, so the real door is never more than one press away.
 * The words are in src/data/site.ts (`bar`); the behavior is in src/bar/bar.js, written into the page like the notice's.
 */
const script = readFileSync(path.join(process.cwd(), "src/bar/bar.js"), "utf8");

function Arrow({ way }: { way: "up" | "down" | "left" | "right" }) {
  const turn = { down: 0, left: 90, up: 180, right: 270 }[way];
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="arrow" style={{ rotate: `${turn}deg` }}>
      <path d="M12 4v15M5.5 12.5 12 19l6.5-6.5" />
    </svg>
  );
}

function Cookie() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="cookie">
      <path d="M17 3a13 13 0 1 0 12 13.6 4.6 4.6 0 0 1-5.4-4.4 4.6 4.6 0 0 1-5.2-4.9A4.6 4.6 0 0 1 17 3Z" />
      <circle cx="11" cy="12" r="1.9" />
      <circle cx="10.5" cy="20" r="1.9" />
      <circle cx="17.5" cy="17" r="1.9" />
      <circle cx="19" cy="23.5" r="1.9" />
    </svg>
  );
}

export default function Bar() {
  const { bar, door } = site;
  return (
    <>
      <aside id="bar" className="bar" aria-label={bar.label} suppressHydrationWarning>
        <div className="bar-line" aria-hidden="true" />
        <div className="frame bar-in">
          <button type="button" className="bar-button" data-bar-open aria-haspopup="dialog" aria-label={bar.cookie} title={bar.cookie}>
            <Cookie />
          </button>
          <button type="button" className="bar-button bar-back" data-bar-slide="-1" aria-label={bar.back} title={bar.back}>
            <Arrow way="left" />
          </button>
          <ul data-bar-links>
            <li>
              <a href={door.href} className="bar-own">
                {bar.own}
              </a>
            </li>
            {bar.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <button type="button" className="bar-button bar-more" data-bar-slide="1" aria-label={bar.more} title={bar.more}>
            <Arrow way="right" />
          </button>
        </div>
      </aside>
      <dialog id="around" className="window" aria-labelledby="around-title" suppressHydrationWarning>
        <div className="window-in">
          <h2 id="around-title">{bar.title}</h2>
          <h3>{bar.remembers}</h3>
          {bar.keeps.length === 0 ? <p>{bar.nothing}</p> : null}
          <ul className="keeps">
            {bar.keeps.map((item) => (
              <li key={item.key} data-kept={item.key} suppressHydrationWarning>
                <code>{item.key}</code> {item.text} <b className="yes">{bar.kept}</b>
                <b className="no">{bar.notKept}</b>
              </li>
            ))}
          </ul>
          <p>{bar.sent}</p>
          <p className="soft">{bar.beside}</p>
          <div className="jumps">
            {bar.keeps.length > 0 ? (
              <button type="button" className="button" data-bar-forget>
                {bar.forget}
              </button>
            ) : null}
            <button type="button" className="button" data-bar-close>
              {bar.close}
            </button>
          </div>
        </div>
        {/* Up and down inside the window, shown only when it is taller than the screen. */}
        <div className="rail" data-rail hidden suppressHydrationWarning>
          <button type="button" className="nav-button" data-rail-to="top" aria-label={bar.top} title={bar.top} suppressHydrationWarning>
            <Arrow way="up" />
          </button>
          <button type="button" className="nav-button" data-rail-to="foot" aria-label={bar.foot} title={bar.foot} suppressHydrationWarning>
            <Arrow way="down" />
          </button>
        </div>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <Script src="/nav/nav.js" strategy="afterInteractive" data-into=".bar-in" />
    </>
  );
}
