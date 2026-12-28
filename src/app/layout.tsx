import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import Bar from "@/components/Bar";
import Door from "@/components/Door";
import GiveWindow from "@/components/GiveWindow";
import Nav from "@/components/Nav";
import Notice from "@/components/Notice";
import { maker, site } from "@/data/site";
import { own, says, standing, theirWords } from "@/data/standing";
import "../../public/nav/nav.css";
import "./globals.css";

/* The typeface is a file in this repository (src/fonts, with its license), served from this site itself. */
const text = localFont({
  src: [
    { path: "../fonts/atkinson-hyperlegible-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/atkinson-hyperlegible-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-text-face",
  display: "swap",
});

/* The author of this site is the friend who made it, never Courtney Rose, until the keys are Courtney Rose's. Then nobody is named here. */
const made = standing !== "theirs";
const author = `${maker.name} (${maker.handle} on GitHub), a friend${standing === "unofficial" ? ". Not Courtney Rose." : ", with Courtney Rose’s permission."}`;
const title = `${site.title}${says.tag}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.address),
  title: { default: title, template: `%s | ${title}` },
  description: site.description,
  ...(made ? { authors: [{ name: author, url: maker.href }], creator: maker.handle, publisher: maker.handle } : {}),
  /* Search engines: the switch is `indexable` in src/data/site.ts. */
  robots: site.indexable
    ? { index: true, follow: true }
    : { index: false, follow: false, noarchive: true, nosnippet: true, noimageindex: true },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  referrer: "no-referrer",
};

/* For programs: drasticstatic wrote and publishes this site. Courtney Rose is only what it is about. */
const person = { "@type": "Person", name: maker.handle, url: maker.href };
const facts = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: title,
  url: site.address,
  description: site.description,
  ...(made ? { author: person, creator: person, publisher: person } : {}),
  about: { "@type": "Person", name: site.about, sameAs: [site.door.href] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light dark" };

const tone = {
  "--tone-primary": site.tone.primary,
  "--tone-deep": site.tone.deep,
  "--tone-mid": site.tone.mid,
  "--tone-tint": site.tone.tint,
  "--tone-on-dark": site.tone.onDark,
  "--tone-on-dark-soft": site.tone.onDarkSoft,
} as CSSProperties;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const { speaks, line, links } = site.foot;
  return (
    <html lang={site.language} className={text.variable} style={tone} suppressHydrationWarning>
      <body>
        <a href="#main" className="skip">
          {site.ui.skip}
        </a>
        <Notice />
        <Door />
        <header className="frame head">
          <Link href="/" className="head-name">
            {site.title}
          </Link>
          <Nav />
        </header>
        <main id="main" className="frame">
          {children}
        </main>
        <footer className="frame foot">
          {says.foot ? (
            <p className="foot-says">
              {says.foot.before}
              <a href={own.href} className="text-link">
                {own.label}
              </a>
              {says.foot.after}
            </p>
          ) : null}
          {standing === "theirs" && theirWords ? <p className="foot-says">{theirWords}</p> : null}
          <p>
            {speaks}
            {line}
          </p>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-link">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <GiveWindow />
            </li>
          </ul>
        </footer>
        <Bar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facts) }} />
      </body>
    </html>
  );
}
