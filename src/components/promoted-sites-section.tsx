"use client";

import { ArrowUpRight, Blocks } from "lucide-react";
import { promotedSites } from "@/data/promoted-sites";

declare global {
  interface Window {
    gtag?: (
      command: string,
      eventName: string,
      parameters?: Record<string, string>,
    ) => void;
  }
}

export function PromotedSitesSection() {
  return (
    <section
      id="more-from-us"
      aria-labelledby="more-from-us-title"
      className="bg-[#edf3f0] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
            Beyond the journey
          </p>
          <h2
            id="more-from-us-title"
            className="mt-3 font-serif text-4xl leading-tight text-pine sm:text-5xl"
          >
            More from us.
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            We also create useful digital experiences for everyday life. Take a
            look at what we’re building.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          {promotedSites.map((site) => (
            <article
              key={site.slug}
              className="flex flex-col rounded-3xl border border-pine/10 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-8"
            >
              <div className="grid size-12 place-items-center rounded-2xl bg-[#edf3f0] text-pine">
                <Blocks aria-hidden="true" className="size-6" />
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
                {site.category}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-pine">{site.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                {site.description}
              </p>
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${site.buttonText} at ${site.name} (opens in a new tab)`}
                onClick={() => {
                  window.gtag?.("event", "select_content", {
                    content_type: "promoted_site",
                    item_id: site.slug,
                    link_url: site.url,
                    section_location: "homepage",
                  });
                }}
                className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-pine px-5 text-sm font-semibold text-white transition hover:bg-pine/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
              >
                {site.buttonText}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
