import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "HTML Sitemap",
  description: "Browse all pages on Hello Travel India, including Kashmir tour packages, experiences, transport, and travel information.",
  alternates: { canonical: "/sitemap" },
  robots: { index: true, follow: true },
};

const pages = [
  ["Home", "/"],
  ["Kashmir Tour Packages", "/packages"],
  ["Kashmir Valley & Dal Lake Houseboat · 5 Nights / 6 Days", "/packages/kashmir-valley-houseboat-5n6d"],
  ["Kashmir Valley Highlights · 4 Nights / 5 Days", "/packages/kashmir-tour-package-4n5d"],
  ["Complete Kashmir Group Tour", "/packages/complete-kashmir"],
  ["Dal Lake Shikara Experience", "/experiences"],
  ["Srinagar Cabs & Fleet", "/fleet"],
  ["About Hello Travel India", "/about"],
  ["Kashmir Pre-Wedding Shoot Planning", "/pre-wedding-shoot-kashmir"],
  ["Contact", "/contact"],
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms"],
];

export default function SitemapPage() {
  return (
    <PageShell>
      <main className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Explore the site</p>
        <h1 className="mt-3 font-serif text-5xl leading-tight text-pine sm:text-6xl">Sitemap</h1>
        <p className="mt-5 max-w-2xl leading-7 text-slate-600">
          Find Kashmir travel ideas, tour packages, local experiences, and ways to plan with {business.name}.
        </p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {pages.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-pine transition hover:border-amber-600 hover:text-amber-700">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-slate-500">
          Search engines can use the <a className="font-semibold text-pine underline" href="/sitemap.xml">XML sitemap</a> for discovery.
        </p>
      </main>
    </PageShell>
  );
}
