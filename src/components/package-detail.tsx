"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, BedDouble, Bus, Check, Clock3, MapPin, Mountain, ShieldCheck, Sparkles, Users, Utensils, Waves } from "lucide-react";
import { TripPlannerDialog } from "@/components/trip-planner-dialog";
import { Button } from "@/components/ui/button";
import packageData from "@/data/packages/complete-kashmir.json";

const facts = [
  { icon: Clock3, label: "Duration", value: packageData.duration },
  { icon: Users, label: "Group size", value: packageData.groupSize },
  { icon: BedDouble, label: "Stay", value: packageData.hotel },
  { icon: Bus, label: "Transport", value: packageData.transport },
];

export function PackageDetail() {
  const [activeDay, setActiveDay] = useState(0);
  const [activeImage, setActiveImage] = useState(0);
  const day = packageData.itinerary[activeDay];

  return <>
    <section className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="mb-7 flex items-center gap-2 text-sm text-slate-500"><a href="/packages" className="hover:text-pine">Packages</a><span>/</span><span className="font-semibold text-pine">{packageData.title}</span></div>
      <div className="grid gap-8 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
        <div><p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-amber-700"><Sparkles className="size-4" />{packageData.eyebrow}</p><h1 className="mt-3 max-w-3xl font-serif text-5xl leading-[1.08] text-pine sm:text-6xl">{packageData.title}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Four memorable days through Srinagar, Gulmarg and Sonamarg, thoughtfully arranged for your group.</p></div>
        <div className="flex flex-wrap gap-2 lg:justify-end">{packageData.highlights.map((item) => <span key={item} className="rounded-full border border-pine/10 bg-white px-4 py-2 text-xs font-semibold text-pine">{item}</span>)}</div>
      </div>
      <div className="mt-8 grid gap-3 lg:grid-cols-[1.55fr_.72fr_.72fr]">
        <div className="relative min-h-[330px] overflow-hidden rounded-[2rem] bg-pine sm:min-h-[470px] lg:row-span-2"><Image src={packageData.gallery[activeImage].src} alt={packageData.gallery[activeImage].alt} fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" /><div className="absolute bottom-6 left-6 text-white"><span className="text-xs font-bold uppercase tracking-[.18em]">The Kashmir valley</span><p className="mt-1 font-serif text-2xl">A journey worth taking slowly</p></div><div className="absolute bottom-6 right-5 flex gap-2">{packageData.gallery.map((image, index) => <button key={image.src} type="button" onClick={() => setActiveImage(index)} aria-label={`Show photo ${index + 1}`} aria-pressed={activeImage === index} className={`size-2.5 rounded-full border border-white ${activeImage === index ? "bg-white" : "bg-white/30"}`} />)}</div></div>
        {packageData.gallery.slice(1).map((image, index) => <button key={image.src} onClick={() => setActiveImage(index + 1)} aria-label={`View ${image.alt}`} className="group relative hidden min-h-52 overflow-hidden rounded-[1.5rem] bg-pine lg:block"><Image src={image.src} alt={image.alt} fill sizes="24vw" className="object-cover transition duration-700 group-hover:scale-105" /><span className="absolute inset-0 bg-black/10 transition group-hover:bg-black/0" /></button>)}
      </div>
      <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">{facts.map(({ icon: Icon, label, value }) => <article key={label} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"><Icon className="size-5 text-amber-700" /><p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</p><p className="mt-1 text-sm font-bold leading-5 text-pine">{value}</p></article>)}</div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_350px] lg:py-20">
      <div id="itinerary"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-amber-700">The journey</p><h2 className="mt-2 font-serif text-4xl text-pine">Your day-by-day itinerary</h2></div><p className="flex items-center gap-2 text-sm text-slate-500"><MapPin className="size-4 text-amber-700" /> Srinagar · Gulmarg · Sonamarg</p></div>
        <div className="mt-7 grid gap-6 md:grid-cols-[190px_1fr]">
          <div className="flex gap-2 overflow-auto pb-1 md:flex-col md:overflow-visible">{packageData.itinerary.map((item, index) => <button key={item.day} onClick={() => setActiveDay(index)} aria-pressed={activeDay === index} className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${activeDay === index ? "bg-pine text-white shadow-lg shadow-pine/15" : "border border-slate-200 bg-white text-slate-600 hover:border-pine/30"}`}><span className={`font-serif text-2xl ${activeDay === index ? "text-amber-300" : "text-amber-700"}`}>0{item.day}</span><span className="text-sm font-bold">Day {item.day}</span></button>)}</div>
          <article className="rounded-[1.75rem] border border-slate-200 bg-white p-5 sm:p-8"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-amber-700">Day 0{day.day} · {day.location}</p><h3 className="mt-2 font-serif text-3xl leading-tight text-pine">{day.title}</h3></div><div className="flex flex-wrap gap-1.5">{day.meals.map((meal) => <span key={meal} className="rounded-full bg-[#f4f6f2] px-3 py-1.5 text-xs font-semibold text-slate-600"><Utensils className="mr-1 inline size-3.5 text-amber-700" />{meal}</span>)}</div></div><div className="my-6 h-px bg-slate-100"/><ol className="grid gap-4">{day.activities.map((activity, index) => <li key={activity} className="flex gap-3 text-sm leading-6 text-slate-600"><span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#eef4f0] text-[10px] font-bold text-pine">{String(index + 1).padStart(2, "0")}</span>{activity}</li>)}</ol>{day.note && <div className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950"><strong>Good to know:</strong> {day.note}</div>}</article>
        </div>
      </div>
      <aside className="lg:sticky lg:top-28 lg:self-start"><div className="rounded-[1.75rem] bg-pine p-6 text-white shadow-xl shadow-pine/15 sm:p-7"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-emerald-200"><ShieldCheck className="size-4" /> Group departure</div><p className="mt-5 text-sm text-white/70">Starting from</p><p className="mt-1 font-serif text-4xl">₹{packageData.price.toLocaleString("en-IN")}<span className="font-sans text-sm font-medium text-white/70"> / person</span></p><p className="mt-2 text-xs leading-5 text-white/65">{packageData.priceNote}</p><div className="my-6 h-px bg-white/15"/><div className="grid gap-3 text-sm text-white/85"><p><Clock3 className="mr-2 inline size-4 text-emerald-200" />{packageData.duration}</p><p><MapPin className="mr-2 inline size-4 text-emerald-200" />Travel date: {packageData.travelDate}</p><p><Users className="mr-2 inline size-4 text-emerald-200" />20 paying guests + 1 Tour Manager</p></div><TripPlannerDialog preset={packageData.title + " Kashmir"} trigger={<Button className="mt-6 w-full bg-white text-pine hover:bg-emerald-50">Enquire about this tour <ArrowUpRight className="size-4" /></Button>} /><a href="#inclusions" className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-white/75 hover:text-white">See everything included <ArrowDown className="size-4" /></a></div><div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">A little extra care</p><p className="mt-2 text-sm font-semibold leading-6 text-pine">Local guide, comfortable group transport and daily refreshments are arranged for you.</p></div></aside>
    </section>

    <section id="inclusions" className="bg-[#edf3f0] py-16 sm:py-20"><div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-amber-700">Included in your package</p><h2 className="mt-2 font-serif text-4xl leading-tight text-pine">The details are taken care of.</h2><p className="mt-4 max-w-md leading-7 text-slate-600">From airport transfers to the marquee experiences, your group can focus on enjoying the valley.</p><div className="mt-7 flex items-center gap-3 rounded-2xl bg-white p-4"><Mountain className="size-7 text-amber-700"/><p className="text-sm font-semibold text-pine">{packageData.guide}</p></div><div className="mt-3 flex items-center gap-3 rounded-2xl bg-white p-4"><Waves className="size-7 text-amber-700"/><p className="text-sm font-semibold text-pine">Dal Lake Shikara + Gulmarg Gondola, both phases</p></div></div><div className="grid content-start gap-3 sm:grid-cols-2">{packageData.inclusions.map((item, index) => <article key={item} className="flex gap-3 rounded-2xl bg-white p-4"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#edf3f0] text-xs font-bold text-pine">{String(index + 1).padStart(2, "0")}</span><p className="text-sm leading-6 text-slate-700">{item}</p><Check className="ml-auto mt-1 size-4 shrink-0 text-emerald-700" /></article>)}</div></div></section>
    <section className="mx-auto max-w-7xl px-5 py-14 text-center sm:px-8"><p className="font-serif text-2xl text-pine">Thank you for choosing Hello Travel India.</p><p className="mt-2 text-slate-600">{packageData.closing}</p></section>
  </>;
}
