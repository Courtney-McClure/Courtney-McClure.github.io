import { site } from "@/data/site";

/** The same words on the give page and in the give window. */
export default function GiveWords() {
  const { kept, note, ways } = site.give;
  return (
    <>
      {ways.length === 0 ? (
        <div className="kept">
          <p>{kept}</p>
          <p className="kept-for">{site.ui.keptFor}</p>
        </div>
      ) : (
        <ul className="rows">
          {ways.map((way) => (
            <li key={way.href}>
              <a href={way.href} className="row-name">
                {way.label}
              </a>
              <span>
                As published on {way.from}, read {way.read}
              </span>
            </li>
          ))}
        </ul>
      )}
      <p className="soft">{note}</p>
    </>
  );
}
