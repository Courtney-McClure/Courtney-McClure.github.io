"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

export default function Nav() {
  const here = usePathname();
  return (
    <nav aria-label={site.ui.nav}>
      <ul>
        {site.pages.map((page) => (
          <li key={page.href}>
            <Link href={page.href} aria-current={here === page.href ? "page" : undefined}>
              {page.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
