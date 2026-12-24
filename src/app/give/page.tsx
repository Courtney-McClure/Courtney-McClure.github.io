import type { Metadata } from "next";
import GiveWords from "@/components/GiveWords";
import { site } from "@/data/site";

export const metadata: Metadata = { title: site.give.title };

export default function GivePage() {
  return (
    <div className="narrow">
      <h1>{site.give.title}</h1>
      <GiveWords />
    </div>
  );
}
