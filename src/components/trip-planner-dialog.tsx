"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { business, whatsappHref } from "@/data/business";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type TripPlannerDialogProps = { trigger?: React.ReactNode; open?: boolean; onOpenChange?: (open: boolean) => void };

export function TripPlannerDialog({ trigger, open, onOpenChange }: TripPlannerDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = open !== undefined;
  const dialogOpen = isControlled ? open : internalOpen;
  const setDialogOpen = (nextOpen: boolean) => {
    if (!isControlled) setInternalOpen(nextOpen);
    onOpenChange?.(nextOpen);
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const destination = String(form.get("destination") ?? "").trim();
    const dates = String(form.get("dates") ?? "").trim();
    const guests = String(form.get("guests") ?? "").trim();
    const notes = String(form.get("notes") ?? "").trim();
    const message = [
      `Hello ${business.name}, I'd love help planning a Kashmir trip.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Destination: ${destination}`,
      `Travel dates: ${dates}`,
      `Travellers: ${guests}`,
      notes ? `Trip notes: ${notes}` : "",
    ].filter(Boolean).join("\n");
    window.open(`${whatsappHref}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setDialogOpen(false);
  }

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
      <DialogContent>
        <div className="pr-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">A local host is ready</p>
          <DialogTitle className="font-serif text-3xl text-pine">Let’s plan your Kashmir trip</DialogTitle>
          <DialogDescription className="mt-2 text-sm leading-6 text-slate-600">Share a few details and we’ll continue the conversation on WhatsApp.</DialogDescription>
        </div>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-name">Your name
              <input id="trip-name" name="name" autoComplete="name" required maxLength={80} className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 font-normal focus-visible:border-pine" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-phone">Phone number
              <input id="trip-phone" name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={30} pattern="[0-9+()\s-]{7,30}" title="Enter a phone number using digits, spaces, or + ( ) -" className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 font-normal focus-visible:border-pine" />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-destination">Where would you like to go?
            <select id="trip-destination" name="destination" defaultValue="" required className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 font-normal focus-visible:border-pine">
              <option value="" disabled>Choose a destination</option>
              {business.destinations.map((destination) => <option key={destination}>{destination}</option>)}
              <option>Help me choose</option>
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-dates">Travel dates
              <input id="trip-dates" name="dates" placeholder="e.g. 12–18 June" required maxLength={80} className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 font-normal focus-visible:border-pine" />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-guests">Travellers
              <select id="trip-guests" name="guests" defaultValue="2" className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 font-normal focus-visible:border-pine">
                {["1", "2", "3", "4", "5", "6+"] .map((count) => <option key={count} value={count}>{count} {count === "1" ? "traveller" : "travellers"}</option>)}
              </select>
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-semibold text-slate-700" htmlFor="trip-notes">Anything else we should know? <span className="font-normal text-slate-500">Optional</span>
            <textarea id="trip-notes" name="notes" rows={3} maxLength={500} className="resize-y rounded-xl border border-slate-300 bg-white px-3 py-2 font-normal focus-visible:border-pine" />
          </label>
          <Button type="submit" className="mt-1 w-full">
            <MessageCircle aria-hidden="true" className="size-4" /> Continue on WhatsApp <ArrowUpRight aria-hidden="true" className="size-4" />
          </Button>
          <p className="text-center text-xs text-slate-500">Your message will be sent to {business.phones[0]}.</p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
