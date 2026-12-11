"use client";

import { useState } from "react";
import { ArrowUpRight, CalendarDays, CarFront, MapPin, MessageCircle, Users } from "lucide-react";
import { business, whatsappHref } from "@/data/business";

type EnquiryMode = "Tour Packages" | "Book a Cab";

export function QuickEnquiryBar() {
  const [mode, setMode] = useState<EnquiryMode>("Tour Packages");
  const [destination, setDestination] = useState("Gulmarg");
  const [date, setDate] = useState("");
  const [pax, setPax] = useState("2 travellers");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [pickupAt, setPickupAt] = useState("");
  const [dropoffAt, setDropoffAt] = useState("");

  const message = [
    `Hello ${business.name}, I would like to ${mode === "Tour Packages" ? "plan a tour" : "book a cab"}.`,
    ...(mode === "Tour Packages" ? [`Destination: ${destination}`, `Travel date: ${date || "To be decided"}`] : [
      `Pickup: ${pickup || "Not specified"}`,
      `Drop-off: ${dropoff || "Not specified"}`,
      `Pickup date and time: ${pickupAt ? pickupAt.replace("T", " ") : "Not specified"}`,
      `Drop-off date and time: ${dropoffAt ? dropoffAt.replace("T", " ") : "Not specified"}`,
    ]),
    `${mode === "Tour Packages" ? "Travellers" : "Vehicle preference"}: ${pax}`,
  ].join("\n");
  const PaxIcon = mode === "Tour Packages" ? Users : CarFront;

  return (
    <div className="relative z-10 mx-auto -mt-20 w-[calc(100%-2rem)] max-w-6xl rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_22px_70px_rgba(15,61,62,.16)] sm:-mt-16 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Start with the essentials</p>
          <h2 className="mt-1 font-serif text-2xl text-pine sm:text-3xl">Tell us how you want to travel.</h2>
        </div>
        <div className="flex rounded-full bg-[#edf4f1] p-1" role="tablist" aria-label="Enquiry type">
          {(["Tour Packages", "Book a Cab"] as EnquiryMode[]).map((item) => (
            <button key={item} type="button" role="tab" aria-selected={mode === item} onClick={() => setMode(item)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${mode === item ? "bg-pine text-white shadow-sm" : "text-pine hover:bg-white/70"}`}>{item}</button>
          ))}
        </div>
      </div>
      <div className={`mt-5 grid gap-3 ${mode === "Book a Cab" ? "md:grid-cols-2 xl:grid-cols-[1fr_1fr_1.2fr_1.2fr_1fr_auto]" : "md:grid-cols-[1.2fr_1fr_1fr_auto] md:items-end"}`}>
        {mode === "Book a Cab" ? <>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-wide text-slate-500" htmlFor="quick-pickup"><span className="flex items-center gap-2"><MapPin className="size-4 text-pine" /> Pickup</span>
            <input id="quick-pickup" list="quick-locations" value={pickup} onChange={(event) => setPickup(event.target.value)} placeholder="Enter pickup location" className="min-h-12 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold normal-case tracking-normal text-slate-800 placeholder:text-slate-400 focus-visible:border-pine" />
          </label>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-wide text-slate-500" htmlFor="quick-dropoff"><span className="flex items-center gap-2"><MapPin className="size-4 text-pine" /> Drop-off</span>
            <input id="quick-dropoff" list="quick-locations" value={dropoff} onChange={(event) => setDropoff(event.target.value)} placeholder="Enter drop-off location" className="min-h-12 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold normal-case tracking-normal text-slate-800 placeholder:text-slate-400 focus-visible:border-pine" />
          </label>
          <datalist id="quick-locations">{[...business.destinations, "Srinagar Airport", "Airport / Hotel transfer"].map((item) => <option key={item} value={item} />)}</datalist>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-wide text-slate-500" htmlFor="quick-pickup-at"><span className="flex items-center gap-2"><CalendarDays className="size-4 text-pine" /> Pickup date &amp; time</span>
            <input id="quick-pickup-at" type="datetime-local" value={pickupAt} onChange={(event) => setPickupAt(event.target.value)} className="min-h-12 min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold normal-case tracking-normal text-slate-800 focus-visible:border-pine" />
          </label>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-wide text-slate-500" htmlFor="quick-dropoff-at"><span className="flex items-center gap-2"><CalendarDays className="size-4 text-pine" /> Drop-off date &amp; time</span>
            <input id="quick-dropoff-at" type="datetime-local" value={dropoffAt} onChange={(event) => setDropoffAt(event.target.value)} className="min-h-12 min-w-0 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold normal-case tracking-normal text-slate-800 focus-visible:border-pine" />
          </label>
        </> : <>
        <label className="grid gap-2 text-xs font-bold uppercase tracking-wide text-slate-500" htmlFor="quick-destination"><span className="flex items-center gap-2"><MapPin className="size-4 text-pine" /> {mode === "Tour Packages" ? "Destination" : "Route / pickup"}</span>
          <select id="quick-destination" value={destination} onChange={(event) => setDestination(event.target.value)} className="min-h-12 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold normal-case tracking-normal text-slate-800 focus-visible:border-pine">
            {business.destinations.map((item) => <option key={item}>{item}</option>)}
            <option>Airport / Hotel transfer</option>
            <option>Custom route</option>
          </select>
        </label>
        <label className="grid gap-2 text-xs font-bold uppercase tracking-wide text-slate-500" htmlFor="quick-date"><span className="flex items-center gap-2"><CalendarDays className="size-4 text-pine" /> Travel month / date</span>
          <input id="quick-date" type="text" value={date} onChange={(event) => setDate(event.target.value)} placeholder="e.g. March 2027" className="min-h-12 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold normal-case tracking-normal text-slate-800 placeholder:text-slate-400 focus-visible:border-pine" />
        </label>
        </>}
        <label className="grid gap-2 text-xs font-bold uppercase tracking-wide text-slate-500" htmlFor="quick-pax"><span className="flex items-center gap-2"><PaxIcon className="size-4 text-pine" /> {mode === "Tour Packages" ? "Pax" : "Vehicle type"}</span>
          <select id="quick-pax" value={pax} onChange={(event) => setPax(event.target.value)} className="min-h-12 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold normal-case tracking-normal text-slate-800 focus-visible:border-pine">
            {mode === "Tour Packages" ? <><option>2 travellers</option><option>3–4 travellers</option><option>5–7 travellers</option><option>8+ travellers</option></> : <><option>Comfort Sedan</option><option>Premium SUV</option><option>Tempo Traveller</option><option>Help me choose</option></>}
          </select>
        </label>
        <a href={`${whatsappHref}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-700 px-5 text-sm font-bold text-white transition hover:bg-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"><MessageCircle className="size-4" aria-hidden="true" /> Enquire now <ArrowUpRight className="size-4" aria-hidden="true" /></a>
      </div>
      <p className="mt-3 text-xs text-slate-500">{mode === "Book a Cab" ? "Share your route and timings; a local travel designer will confirm availability." : "No booking fee. A local travel designer will reply with a thoughtful first plan."}</p>
    </div>
  );
}
