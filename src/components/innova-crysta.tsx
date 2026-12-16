"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, MapPin, Users } from "lucide-react";
import { TripPlannerDialog } from "@/components/trip-planner-dialog";
import { Button } from "@/components/ui/button";

const photos = [
  { src: "/fleet/innova-crysta-snow-helicopter.png", alt: "White Innova Crysta in a snowy Kashmir landscape" },
  { src: "/fleet/innova-crysta-snow.png", alt: "Innova Crysta surrounded by Kashmir's winter mountains" },
  { src: "/fleet/innova-crysta-mountain-road.png", alt: "Innova Crysta ready for a mountain road journey" },
];
const fares = [
  { title: "Srinagar · Full day", detail: "Srinagar to Srinagar", price: "₹3,500", note: "Per day" },
  { title: "Jammu · One way", detail: "Srinagar to Jammu drop", price: "₹8,000", note: "One way" },
  { title: "Gurez · Overnight", detail: "Srinagar to Gurez and return next day", price: "₹16,000", note: "Round trip" },
  { title: "Leh · One way", detail: "Srinagar to Leh drop", price: "₹26,000", note: "One way" },
];

export function InnovaCrysta() {
  const [activePhoto, setActivePhoto] = useState(0);
  const [activeFare, setActiveFare] = useState(0);
  const changePhoto = (direction: number) => setActivePhoto((index) => (index + direction + photos.length) % photos.length);

  return (
    <section id="innova-crysta" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Our featured vehicle</p><h2 className="mt-3 font-serif text-4xl text-pine sm:text-5xl">Meet the Innova Crysta.</h2></div>
          <span className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">Model 2023</span>
        </div>

        <div className="grid overflow-hidden rounded-[2rem] border border-slate-200 bg-[#faf9f6] lg:grid-cols-[1.05fr_.95fr]">
          <div className="relative min-h-[300px] bg-slate-200 sm:min-h-[480px]">
            <Image key={photos[activePhoto].src} src={photos[activePhoto].src} alt={photos[activePhoto].alt} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/60 to-transparent p-5 pt-16">
              <span className="text-sm font-semibold text-white">{activePhoto + 1} / {photos.length} · Kashmir, in comfort</span>
              <div className="flex gap-2"><button type="button" onClick={() => changePhoto(-1)} aria-label="Previous vehicle photo" className="grid size-10 place-items-center rounded-full bg-white/90 text-pine"><ChevronLeft className="size-5" /></button><button type="button" onClick={() => changePhoto(1)} aria-label="Next vehicle photo" className="grid size-10 place-items-center rounded-full bg-white/90 text-pine"><ChevronRight className="size-5" /></button></div>
            </div>
            <div className="absolute left-5 top-5 flex gap-2">{photos.map((photo, index) => <button key={photo.src} type="button" onClick={() => setActivePhoto(index)} aria-label={`Show vehicle photo ${index + 1}`} aria-pressed={activePhoto === index} className={`relative size-14 overflow-hidden rounded-xl border-2 transition sm:size-16 ${activePhoto === index ? "border-white ring-2 ring-pine" : "border-white/60 opacity-80"}`}><Image src={photo.src} alt="" fill className="object-cover" sizes="64px" /></button>)}</div>
          </div>

          <div className="p-6 sm:p-9 lg:p-10">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-800"><MapPin className="size-4" /> Srinagar based · Private cab</div>
            <h3 className="mt-3 font-serif text-3xl text-pine">Your Kashmir journey, made easy.</h3>
            <p className="mt-3 leading-7 text-slate-600">Settle in for valley drives, city days, and long-distance drops in a spacious, comfortable Innova Crysta.</p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-600"><span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2"><Users className="size-4 text-pine" /> Spacious cabin</span><span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2"><Check className="size-4 text-pine" /> Local driver</span></div>
            <div className="mt-8"><div className="flex items-center justify-between"><h4 className="font-bold text-pine">Choose your route</h4><span className="text-xs text-slate-500">Select to highlight</span></div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">{fares.map((fare, index) => <button key={fare.title} type="button" onClick={() => setActiveFare(index)} aria-pressed={activeFare === index} className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${activeFare === index ? "border-pine bg-white ring-1 ring-pine" : "border-slate-200 bg-white/60"}`}><div className="flex items-start justify-between gap-2"><span className="text-sm font-bold text-pine">{fare.title}</span><span className="text-right font-serif text-xl text-amber-800">{fare.price}</span></div><p className="mt-1 text-xs leading-5 text-slate-500">{fare.detail}</p><p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">{fare.note}</p></button>)}</div>
            </div>
            <TripPlannerDialog serviceType="Cab Only" trigger={<Button className="mt-6 w-full justify-center">Enquire about {fares[activeFare].title}<ArrowUpRight className="size-4" /></Button>} />
            <p className="mt-3 text-center text-xs leading-5 text-slate-500">Share your travel dates to confirm availability and route details.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
