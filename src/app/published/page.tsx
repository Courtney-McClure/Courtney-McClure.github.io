import type { Metadata } from "next";
import Source from "@/components/Source";
import { groups, published } from "@/data/published";

export const metadata: Metadata = { title: "The index" };

export default function PublishedPage() {
  const { title, lead, results } = published;
  return (
    <>
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      {groups.map((group) => (
        <section key={group.id} className="block">
          <h2>{group.title}</h2>
          <ul className={group.id === "videos" ? "rows single" : "rows"}>
            {group.lines.map((line) => (
              <li key={line.name}>
                <a href={line.href} className="row-name">
                  {line.name}
                </a>
                {line.says ? <q>{line.says}</q> : null}
                {line.address ? <span className="address">{line.address}</span> : null}
              </li>
            ))}
          </ul>
          {group.after ? (
            <p>
              <a href={group.after.href} className="text-link">
                {group.after.name}
              </a>
            </p>
          ) : null}
          {group.id === "pages" ? (
            <p className="soft">
              <a href={results.href} className="text-link">
                myarchitectera.com
              </a>{" "}
              also says: <q>{results.says}</q>
            </p>
          ) : null}
          <Source {...group.from} />
        </section>
      ))}
    </>
  );
}
