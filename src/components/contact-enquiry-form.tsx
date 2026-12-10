"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { business, whatsappHref } from "@/data/business";
import { Button } from "@/components/ui/button";

export function ContactEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [`Hello ${business.name}, I would like a custom Kashmir plan.`, `Name: ${form.get("name")}`, `Phone: ${form.get("phone")}`, `Dates: ${form.get("dates")}`, `Trip details: ${form.get("details")}`].join("\n");
    window.open(`${whatsappHref}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  return <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7" aria-describedby="contact-form-note">
    <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">Direct planning desk</p><h3 className="mt-2 font-serif text-3xl text-pine">Tell us what a good trip feels like.</h3></div>
    <div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="contact-name">Your name<input id="contact-name" name="name" required maxLength={80} autoComplete="name" className="min-h-11 rounded-xl border border-slate-300 px-3 font-normal focus-visible:border-pine" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="contact-phone">Phone number<input id="contact-phone" name="phone" type="tel" required minLength={7} maxLength={30} pattern="[0-9+()\s-]{7,30}" autoComplete="tel" className="min-h-11 rounded-xl border border-slate-300 px-3 font-normal focus-visible:border-pine" /></label></div>
    <label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="contact-dates">Travel dates or month<input id="contact-dates" name="dates" required maxLength={80} placeholder="e.g. 12–18 June" className="min-h-11 rounded-xl border border-slate-300 px-3 font-normal focus-visible:border-pine" /></label>
    <label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="contact-details">Tell us a little about your trip<textarea id="contact-details" name="details" rows={4} required maxLength={700} placeholder="Destinations, pace, group size, stay preferences…" className="rounded-xl border border-slate-300 px-3 py-2 font-normal focus-visible:border-pine" /></label>
    <Button type="submit" className="w-full"><MessageCircle className="size-4" /> {submitted ? "WhatsApp opened — thank you" : "Continue on WhatsApp"} <ArrowUpRight className="size-4" /></Button>
    <p id="contact-form-note" className="text-xs leading-5 text-slate-500">We’ll use these details only to shape your enquiry for {business.phones[0]}.</p>
  </form>;
}
