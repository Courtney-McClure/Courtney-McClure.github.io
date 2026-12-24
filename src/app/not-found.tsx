import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = { title: site.notFound.title };

/* A wrong address. The door to Courtney Rose's own site is above, as on every page. */
export default function NotFound() {
  const { title, back } = site.notFound;
  return (
    <div className="narrow">
      <h1>{title}</h1>
      <p className="lead">
        <Link href="/" className="text-link">
          {back}
        </Link>
      </p>
    </div>
  );
}
