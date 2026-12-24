import type { Metadata } from "next";
import Source from "@/components/Source";
import { doors } from "@/data/published";

export const metadata: Metadata = { title: "Two doors" };

export default function DoorsPage() {
  const { title, lead, panels, note } = doors;
  return (
    <>
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      <div className="panels">
        {panels.map((panel) => (
          <section key={panel.name} className="panel">
            <h2>{panel.name}</h2>
            <p>{panel.line}</p>
            <p>
              <a href={panel.open.href} className="text-link">
                {panel.open.label}
              </a>
            </p>
            <Source {...panel.from} />
          </section>
        ))}
      </div>
      <p className="soft">{note}</p>
    </>
  );
}
