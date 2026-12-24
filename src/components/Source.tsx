import { READ } from "@/data/published";

/** The quiet line under a group of facts: which public page they came from, and the day it was read. */
export default function Source({ label, href }: { label: string; href: string }) {
  return (
    <p className="source">
      From <a href={href}>{label}</a>, read <time dateTime={READ.iso}>{READ.day}</time>
    </p>
  );
}
