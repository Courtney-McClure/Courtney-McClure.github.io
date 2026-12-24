import { readFileSync } from "node:fs";
import path from "node:path";
import { maker, site, standing } from "@/data/site";

/*
 * Who made this home, said before anything else on every page.
 *   With JavaScript: a dialog that has to be answered before the page can be used, then a badge that stays and opens it again.
 *   Without JavaScript: the same words, as a banner at the top.
 * The behavior is in src/notice/notice.js. It is written into the page, right after the dialog, so nothing can be used first.
 */
const script = readFileSync(path.join(process.cwd(), "src/notice/notice.js"), "utf8");

function Words({ id }: { id?: string }) {
  const { made, stands, word, front } = site.notice;
  return (
    <div id={id} className="notice-words">
      <p>
        {made[0]}
        <a href={maker.href}>{maker.handle}</a>
        {made[1]}
      </p>
      <p>
        <strong>{stands}</strong>
      </p>
      <p>{word}</p>
      <p>{front}</p>
    </div>
  );
}

export default function Notice() {
  const { badge, title, go, ok } = site.notice;
  return (
    <>
      <div className="strip">
        <div className="frame">
          <button type="button" className="badge" data-notice-open aria-haspopup="dialog">
            {badge}
          </button>
          <div className="banner" role="note" aria-label={badge}>
            <p>
              <strong>{title}</strong>
            </p>
            <Words />
            <p>
              <a href={site.door.href}>{go}</a>
            </p>
          </div>
        </div>
      </div>
      <dialog
        id="notice"
        className="notice"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="notice-title"
        aria-describedby="notice-words"
        data-standing={standing}
        suppressHydrationWarning
      >
        <div className="notice-in">
          <h2 id="notice-title">{title}</h2>
          <Words id="notice-words" />
          <div className="notice-answers">
            <a href={site.door.href} className="answer strong" data-notice-first>
              {go}
            </a>
            <button type="button" className="answer" data-notice-ok>
              {ok}
            </button>
          </div>
        </div>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
