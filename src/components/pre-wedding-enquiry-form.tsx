"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { business, whatsappHref } from "@/data/business";

export function PreWeddingEnquiryForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = ["Hello, I’m planning a pre-wedding shoot in Kashmir.", `Shoot dates: ${data.get("dates")}`, `Preferred spots: ${data.get("spots")}`, `Couple / crew count: ${data.get("people")}`, `Vehicle preference: ${data.get("vehicle")}`, `Stay planning needed: ${data.get("stay") || "No"}`].join("\n");
    window.open(`${whatsappHref}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }
  return <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><h2 className="font-serif text-3xl text-pine">Plan your shoot, ride & stay</h2><p className="mt-2 text-sm leading-6 text-slate-600">Share a few details and we’ll help you work out the route and vehicle.</p><form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2"><label className="grid gap-1.5 text-sm font-semibold text-slate-700">Shoot dates<input required name="dates" type="text" placeholder="e.g. 12–15 September" className="rounded-xl border border-slate-300 px-3 py-3 font-normal" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-700">Preferred spots<input required name="spots" type="text" placeholder="Dal Lake, Gulmarg…" className="rounded-xl border border-slate-300 px-3 py-3 font-normal" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-700">Couple / crew count<input required name="people" type="number" min="1" max="50" placeholder="Number of people" className="rounded-xl border border-slate-300 px-3 py-3 font-normal" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-700">Vehicle preference<select name="vehicle" className="rounded-xl border border-slate-300 bg-white px-3 py-3 font-normal"><option>SUV with generous boot space</option><option>Sedan</option><option>Tempo Traveller / crew van</option><option>Help me choose</option></select></label><label className="flex items-center gap-2 text-sm text-slate-700 sm:col-span-2"><input name="stay" type="checkbox" className="size-4 accent-[#0f3d3e]" />Also help us plan accommodation</label><button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-pine px-6 text-sm font-bold text-white hover:bg-pine/90 sm:col-span-2">Send shoot enquiry on WhatsApp <ArrowUpRight className="size-4" /></button></form>{sent && <p role="status" className="mt-4 text-sm text-pine">WhatsApp is opening with your enquiry. If it doesn’t open, email <a className="underline" href={`mailto:${business.email}`}>{business.email}</a>.</p>}<p className="mt-4 text-xs text-slate-500">Prefer email? <a className="font-semibold text-pine underline" href={`mailto:${business.email}?subject=${encodeURIComponent("Kashmir pre-wedding shoot enquiry")}`}>{business.email}</a></p></div>;
}
