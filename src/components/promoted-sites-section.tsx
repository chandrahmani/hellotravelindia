"use client";

import {
  ArrowUpRight,
  CalendarDays,
  CarFront,
  Code2,
  House,
  NotebookPen,
  ReceiptText,
  Sparkles,
  UsersRound,
} from "lucide-react";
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
      aria-label="Featured project"
      className="scroll-mt-28 px-5 py-14 sm:scroll-mt-32 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-7xl space-y-8">
        {promotedSites.map((site) =>
          site.theme === "terminal" ? (
            <WebtechpieAd key={site.slug} site={site} />
          ) : (
            <ClickImagineAd key={site.slug} site={site} />
          ),
        )}
      </div>
    </section>
  );
}

function PromoLink({
  site,
  className,
}: {
  site: (typeof promotedSites)[number];
  className: string;
}) {
  return (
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
      className={className}
    >
      {site.buttonText}
      <ArrowUpRight aria-hidden="true" className="size-4" />
    </a>
  );
}

function ClickImagineAd({
  site,
}: {
  site: (typeof promotedSites)[number];
}) {
  return (
    <article className="grid gap-8 overflow-hidden rounded-[2rem] border border-[#eddfd3] bg-[#fbf5ee] p-6 shadow-sm sm:p-10 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-12 lg:p-14">
      <div className="relative z-10">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#df8a72]/30 bg-white/80 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#a9533f]">
          <Sparkles aria-hidden="true" className="size-3.5" />
          A little something from us
        </p>
        <p className="mt-7 text-sm font-bold tracking-wide text-[#343443]">
          {site.name}
          <span className="mx-2 text-[#df8a72]" aria-hidden="true">
            ·
          </span>
          {site.category}
        </p>
        <h2 className="mt-3 max-w-xl font-serif text-4xl leading-[1.08] tracking-tight text-[#252636] sm:text-5xl lg:text-6xl">
          {site.headline}
        </h2>
        <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
          {site.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <PromoLink
            site={site}
            className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#252636] px-6 text-sm font-semibold text-white shadow-md shadow-[#252636]/10 transition hover:bg-[#38394b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c96d57] focus-visible:ring-offset-2"
          />
          <span className="text-sm font-medium text-slate-500">{site.tagline}</span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative mx-auto w-full max-w-[520px] py-4 lg:py-0"
      >
        <div className="absolute -right-8 -top-12 size-44 rounded-full bg-[#f1cfbf]/60 blur-2xl" />
        <div className="absolute -bottom-12 -left-8 size-44 rounded-full bg-[#e4e7d9]/80 blur-2xl" />
        <div className="relative rotate-[1deg] rounded-[1.75rem] border border-white bg-white/80 p-3 shadow-[0_24px_70px_rgba(52,52,67,.12)] sm:p-4">
          <div className="rounded-[1.3rem] bg-[#f8f7f1] p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-[#e47f65] font-serif text-lg font-bold text-white">
                  ci
                </span>
                <div>
                  <p className="text-sm font-extrabold tracking-tight text-[#252636]">
                    clickimagine
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-slate-500">
                    Practical tools for everyday life
                  </p>
                </div>
              </div>
              <Sparkles className="size-5 text-[#d77d65]" />
            </div>

            <div className="mt-6 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#718071]">
                  Your everyday, a little easier
                </p>
                <p className="mt-2 max-w-[260px] font-serif text-2xl leading-tight text-[#252636] sm:text-3xl">
                  Everything in its place.
                </p>
              </div>
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#e4eadf] text-[#617868]">
                <House className="size-7" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3">
              {[
                { label: "Home", icon: House, tone: "bg-[#e7eee5] text-[#637a68]" },
                { label: "Family", icon: UsersRound, tone: "bg-[#f5e7dc] text-[#bd765c]" },
                { label: "Routines", icon: CalendarDays, tone: "bg-[#e8e9f1] text-[#727797]" },
                { label: "Notes & bills", icon: ReceiptText, tone: "bg-[#f6edcf] text-[#a28346]" },
                { label: "Notes", icon: NotebookPen, tone: "bg-[#eee5ed] text-[#896e8c]" },
                { label: "Vehicles", icon: CarFront, tone: "bg-[#e1ecee] text-[#5a7981]" },
              ].map(({ label, icon: Icon, tone }) => (
                <div
                  key={label}
                  className="flex min-h-[58px] items-center gap-3 rounded-2xl border border-[#ece9e1] bg-white px-3 py-2.5 sm:px-4"
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${tone}`}>
                    <Icon className="size-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#454552] sm:text-sm">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="relative mt-5 text-center text-xs font-medium tracking-wide text-slate-500">
          Small tools. A little more ease.
        </p>
      </div>
    </article>
  );
}

function WebtechpieAd({
  site,
}: {
  site: (typeof promotedSites)[number];
}) {
  return (
    <article className="relative grid gap-8 overflow-hidden rounded-[2rem] border border-[#252c22] bg-[#11170f] p-6 text-white shadow-sm sm:p-10 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-12 lg:p-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(206,246,112,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(206,246,112,.08) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />
      <div className="relative z-10">
        <p className="inline-flex items-center gap-2 border border-[#d1f66b]/35 bg-[#d1f66b]/5 px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#d1f66b]">
          &lt; community + studio /&gt;
        </p>
        <p className="mt-7 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#eaa06d]">
          {site.name} <span className="mx-2 text-white/35">/</span> {site.category}
        </p>
        <h2 className="mt-3 max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight text-[#f6f5ed] sm:text-5xl lg:text-6xl">
          {site.headline}
        </h2>
        <p className="mt-5 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
          {site.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <PromoLink
            site={site}
            className="inline-flex min-h-12 items-center gap-3 bg-[#d1f66b] px-6 text-sm font-bold text-[#172014] transition hover:bg-[#e0ff91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d1f66b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#11170f]"
          />
          <span className="font-mono text-xs font-medium text-white/55">
            {site.tagline}
          </span>
        </div>
      </div>

      <div aria-hidden="true" className="relative mx-auto w-full max-w-[520px]">
        <div className="overflow-hidden border border-white/15 bg-[#161e15] shadow-[0_24px_70px_rgba(0,0,0,.35)]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center bg-[#d1f66b] font-mono text-sm font-black text-[#172014]">
                W/
              </span>
              <span className="font-mono text-xs font-bold text-white/85">
                webtechpie.
              </span>
            </div>
            <Code2 className="size-4 text-[#d1f66b]" />
          </div>
          <div className="p-4 sm:p-6">
            <div className="flex items-center gap-2 font-mono text-[10px] text-white/50 sm:text-xs">
              <span className="text-[#eaa06d]">$</span>
              <span>git checkout community</span>
              <span className="ml-auto text-[#d1f66b]">● LIVE</span>
            </div>
            <p className="mt-5 font-mono text-xl font-bold leading-tight text-[#f6f5ed] sm:text-2xl">
              Build in the open.
              <br />
              <span className="text-[#d1f66b]">Ship together.</span>
            </p>
            <div className="mt-6 grid gap-2.5">
              {[
                { number: "01", title: "Learn together", detail: "Questions welcome." },
                { number: "02", title: "Build in public", detail: "Projects worth sharing." },
                { number: "03", title: "Make it real", detail: "Ideas into working software." },
              ].map((item) => (
                <div
                  key={item.number}
                  className="flex items-center gap-3 border border-white/10 bg-white/[.035] px-3 py-3 sm:px-4"
                >
                  <span className="font-mono text-[10px] font-bold text-[#eaa06d]">
                    / {item.number}
                  </span>
                  <span className="text-xs font-bold text-white/90 sm:text-sm">
                    {item.title}
                  </span>
                  <span className="ml-auto hidden text-right text-[10px] text-white/45 sm:inline">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] text-white/40">
              LOW BUG COUNT · HIGH CURIOSITY · OCCASIONAL SEMICOLONS
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
