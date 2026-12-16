"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Clock3, MapPinned } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TripPlannerDialog } from "@/components/trip-planner-dialog";
import packageData from "@/data/packages/complete-kashmir.json";
import fiveDayPackage from "@/data/packages/kashmir-tour-package-4n5d.json";
import sixDayPackage from "@/data/packages/kashmir-valley-houseboat-5n6d.json";

type Package = { title: string; category: string; duration: string; price: string; priceSuffix?: string; image: string; summary: string; highlights: string[]; href?: string; localImage?: boolean };

const packages: Package[] = [
  { title: sixDayPackage.title, category: "Family Getaways", duration: sixDayPackage.duration, price: `₹${sixDayPackage.totalPrice.toLocaleString("en-IN")}`, priceSuffix: " total", image: sixDayPackage.heroImage, localImage: true, href: "/packages/kashmir-valley-houseboat-5n6d", summary: "A family-friendly Kashmir circuit with a Gulmarg overnight, a Dal Lake houseboat stay and a one-hour Shikara ride.", highlights: ["5 nights across three stays", "Houseboat on Dal Lake", "Total for stated occupancy"] },
  { title: fiveDayPackage.title, category: "Family Getaways", duration: fiveDayPackage.duration, price: `₹${fiveDayPackage.price.toLocaleString("en-IN")}`, image: fiveDayPackage.heroImage, localImage: true, href: "/packages/kashmir-tour-package-4n5d", summary: "A five day circuit through Srinagar, Sonamarg, Pahalgam and Gulmarg, with hotel breakfast, dinner and a Dal Lake Shikara ride.", highlights: ["Minimum 10 adults", "Hotel Royal Arabia", "Shikara ride included"] },
  { title: packageData.title, category: "Corporate Groups", duration: packageData.duration, price: `₹${packageData.price.toLocaleString("en-IN")}`, image: packageData.heroImage, localImage: true, href: "/packages/complete-kashmir", summary: "A fully arranged group journey through Srinagar, Gulmarg, and Sonamarg, with a local guide and both Gondola phases.", highlights: ["Gulmarg Gondola, both phases", "4-star Grand Kaiser Hotel", "20 guests + tour manager"] },
  { title: "Classic Kashmir Paradise", category: "Family Getaways", duration: "4 Nights / 5 Days", price: "₹24,900", image: "photo-1470770841072-f978cf4d019e", summary: "A beautifully paced first taste of the valley, linking Srinagar, Gulmarg, and Pahalgam.", highlights: ["Dal Lake shikara ride", "Gulmarg meadow day", "Pahalgam riverside picnic"] },
  { title: "Gulmarg Winter & Gondola Escape", category: "Adventure & Snow", duration: "3 Nights / 4 Days", price: "₹19,500", image: "photo-1516026672322-bc52d61a55d5", summary: "Snow days, a Gondola adventure, and warm evenings planned around mountain weather.", highlights: ["Gondola assistance", "Snow experience planning", "Private winter-ready cab"] },
  { title: "Romantic Dal Lake Houseboat & Valley Retreat", category: "Honeymoon & Luxury", duration: "5 Nights / 6 Days", price: "₹39,900", image: "photo-1595815771614-ade9d652a65d", summary: "Slow mornings on Dal Lake paired with private valley stays and sunset drives for two.", highlights: ["Heritage houseboat night", "Couple's shikara sunset", "Private candlelit valley stop"] },
  { title: "Offbeat Meadows: Sonmarg & Doodhpathri", category: "Adventure & Snow", duration: "4 Nights / 5 Days", price: "₹27,900", image: "photo-1519681393784-d120267933ba", summary: "Trade the expected route for open meadows, high mountain air, and quiet local corners.", highlights: ["Sonmarg glacier day", "Doodhpathri meadow drive", "Flexible photo stops"] },
];

const categories = ["All Packages", "Corporate Groups", "Honeymoon & Luxury", "Family Getaways", "Adventure & Snow"];

export function PackageGrid() {
  const [active, setActive] = useState("All Packages");
  const visiblePackages = useMemo(() => active === "All Packages" ? packages : packages.filter((item) => item.category === active), [active]);

  return (
    <div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Tour package filters">
        {categories.map((category) => <button key={category} type="button" role="tab" aria-selected={active === category} onClick={() => setActive(category)} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${active === category ? "border-pine bg-pine text-white" : "border-slate-200 bg-white text-slate-600 hover:border-pine hover:text-pine"}`}>{category}</button>)}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        {visiblePackages.map((item) => (
          <article key={item.title} className="group grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:grid-cols-[.82fr_1.18fr]">
            <div className="relative min-h-60 overflow-hidden bg-pine sm:min-h-full"><Image src={item.localImage ? item.image : `https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=900&q=85`} alt={`${item.title} Kashmir tour`} fill sizes="(max-width: 640px) 100vw, 40vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3"><span className="text-xs font-bold uppercase tracking-[0.15em] text-amber-700">{item.category}</span><span className="font-serif text-xl text-pine">{item.price}<span className="font-sans text-xs text-slate-500">{item.priceSuffix ?? " / person"}</span></span></div>
              <h3 className="mt-3 font-serif text-2xl leading-tight text-pine">{item.title}</h3>
              <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-slate-500"><span className="inline-flex items-center gap-1.5"><Clock3 className="size-3.5 text-pine" />{item.duration}</span><span className="inline-flex items-center gap-1.5"><MapPinned className="size-3.5 text-pine" />Private journey</span></div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{item.summary}</p>
              <ul className="mt-4 grid gap-2 text-sm text-slate-700">{item.highlights.map((highlight) => <li key={highlight} className="flex items-center gap-2"><Check className="size-4 text-amber-700" />{highlight}</li>)}</ul>
              <div className="mt-5 flex flex-wrap gap-2"><TripPlannerDialog preset={item.title} trigger={<Button size="sm">Get custom quote <ArrowUpRight className="size-4" /></Button>} /><a href={item.href ?? "/packages"} className="inline-flex min-h-10 items-center rounded-full border border-slate-200 px-4 text-sm font-semibold text-pine hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700">View itinerary</a></div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
