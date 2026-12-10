"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
import { business, whatsappHref } from "@/data/business";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type TripPlannerDialogProps = { trigger?: React.ReactNode; preset?: string; serviceType?: string };

export function TripPlannerDialog({ trigger, preset = "", serviceType = "Tour Package" }: TripPlannerDialogProps) {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // “Send enquiry” delivers the completed form directly to the business WhatsApp.
    openWhatsApp(event.currentTarget);
    setSubmitted(true);
  }
  function openWhatsApp(form?: HTMLFormElement) {
    form ??= (document.getElementById("trip-planner-form") as HTMLFormElement | null) ?? undefined;
    const data = form ? new FormData(form) : new FormData();
    const message = [`Hello ${business.name}, I would like to send an enquiry.`, `Service: ${data.get("service") || serviceType}`, `Selection: ${data.get("selection") || preset || "Help me choose"}`, `Name: ${data.get("name") || "To be shared"}`, `Phone / WhatsApp: ${data.get("phone") || "To be shared"}`, `Arrival date: ${data.get("arrival") || "To be decided"}`, `Adults / children: ${data.get("adults") || "2"} adults / ${data.get("children") || "0"} children`, `Special notes: ${data.get("notes") || "None"}`].join("\n");
    window.open(`${whatsappHref}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }
  return <Dialog onOpenChange={(open) => { if (!open) setSubmitted(false); }}>
    {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
    <DialogContent>
      {submitted ? <div className="grid justify-items-center gap-4 py-8 text-center"><CheckCircle2 className="size-14 text-emerald-600" aria-hidden="true" /><DialogTitle className="font-serif text-3xl text-pine">Enquiry sent to WhatsApp</DialogTitle><DialogDescription>Your trip details are ready in WhatsApp for our Srinagar team. Send the message there and we’ll call you shortly.</DialogDescription><Button type="button" onClick={() => openWhatsApp()}><MessageCircle className="size-4" /> Open WhatsApp again <ArrowUpRight className="size-4" /></Button></div> : <><div className="pr-8"><p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">A local host is ready</p><DialogTitle className="font-serif text-3xl text-pine">Plan your Kashmir journey</DialogTitle><DialogDescription className="mt-2 text-sm leading-6 text-slate-600">Share the essentials and we’ll shape the right route, stay, and vehicle.</DialogDescription></div><form id="trip-planner-form" onSubmit={handleSubmit} className="grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-name">Full name<input id="trip-name" name="name" required maxLength={80} autoComplete="name" className="min-h-11 rounded-xl border border-slate-300 px-3 font-normal" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-phone">Phone / WhatsApp number<input id="trip-phone" name="phone" type="tel" required minLength={7} maxLength={30} pattern="[0-9+()\s-]{7,30}" autoComplete="tel" className="min-h-11 rounded-xl border border-slate-300 px-3 font-normal" /></label></div><label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-selection">Package or vehicle<select id="trip-selection" name="selection" defaultValue={preset} className="min-h-11 rounded-xl border border-slate-300 px-3 font-normal"><option value="">Help me choose</option>{business.destinations.map((item) => <option key={item}>{item}</option>)}{preset ? <option value={preset}>{preset}</option> : null}<option>Comfort Sedan</option><option>Premium SUV (Innova Crysta)</option><option>Tempo Traveller</option></select></label><div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-arrival">Arrival date<input id="trip-arrival" name="arrival" type="date" required className="min-h-11 rounded-xl border border-slate-300 px-3 font-normal" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-service">Service type<select id="trip-service" name="service" defaultValue={serviceType} className="min-h-11 rounded-xl border border-slate-300 px-3 font-normal"><option>Tour Package</option><option>Cab Only</option><option>Hotel + Cab</option></select></label></div><div className="grid gap-4 sm:grid-cols-2"><label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-adults">Adults<input id="trip-adults" name="adults" type="number" min="1" max="30" defaultValue="2" required className="min-h-11 rounded-xl border border-slate-300 px-3 font-normal" /></label><label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-children">Children<input id="trip-children" name="children" type="number" min="0" max="20" defaultValue="0" className="min-h-11 rounded-xl border border-slate-300 px-3 font-normal" /></label></div><label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-notes">Special notes<textarea id="trip-notes" name="notes" rows={3} maxLength={600} className="rounded-xl border border-slate-300 px-3 py-2 font-normal" /></label><div className="grid gap-2 sm:grid-cols-2"><Button type="submit">Send enquiry <ArrowUpRight className="size-4" /></Button><Button type="button" variant="secondary" onClick={() => openWhatsApp()}><MessageCircle className="size-4" /> Chat on WhatsApp</Button></div></form></>}
    </DialogContent>
  </Dialog>;
}
