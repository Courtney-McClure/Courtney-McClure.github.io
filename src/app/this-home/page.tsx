import type { Metadata } from "next";
import { home } from "@/data/published";

export const metadata: Metadata = { title: "This home" };

export default function ThisHomePage() {
  const { title, lead, holds, word, shown, keeps } = home;
  return (
    <>
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      <section className="block">
        <h2>{word.title}</h2>
        <p>{word.lead}</p>
        <ul className="rows">
          {word.items.map((item) => (
            <li key={item.name}>
              <b>{item.name}</b>
              <span>{item.line}</span>
            </li>
          ))}
        </ul>
        <p>
          <a href={word.link.href} className="text-link">
            {word.link.label}
          </a>
        </p>
      </section>
      <section className="block">
        <h2>{shown.title}</h2>
        {shown.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>
      <section className="block">
        <h2>{holds.title}</h2>
        <ul className="rows">
          {holds.items.map((item) => (
            <li key={item.name}>
              <b>{item.name}</b>
              <span>
                {item.line}{" "}
                {item.link ? (
                  <a href={item.link.href} className="text-link">
                    {item.link.label}
                  </a>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <section className="block">
        <h2>{keeps.title}</h2>
        <ul className="plain">
          {keeps.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </>
  );
}
