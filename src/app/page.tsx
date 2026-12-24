import Link from "next/link";
import OpenRing from "@/components/OpenRing";
import { site } from "@/data/site";

/* The front page. The door to Courtney Rose's own site stands above this, in the layout, and is larger than anything here. */
export default function HomePage() {
  const { title, front, pages, door } = site;
  return (
    <div className="front">
      <div>
        <h1>{title}</h1>
        <p className="lead">{front.lead}</p>
        <ul className="rows single">
          {pages.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className="row-name">
                {page.label}
              </Link>
              <span>{page.line}</span>
            </li>
          ))}
        </ul>
      </div>
      <figure>
        <OpenRing />
        <figcaption>
          {front.picture} <a href={door.href}>myarchitectera.com</a>.
        </figcaption>
      </figure>
    </div>
  );
}
