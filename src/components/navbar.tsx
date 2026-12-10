"use client";

import Link from "next/link";
import { Menu, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { TripPlannerDialog } from "@/components/trip-planner-dialog";
import { business } from "@/data/business";

const links = [
  { href: "#destinations", label: "Destinations" },
  { href: "#fleet", label: "Private cabs" },
  { href: "#about", label: "Our promise" },
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/70 bg-white/80 px-3 py-3 shadow-sm backdrop-blur-xl sm:px-6">
        <Link href="#home" aria-label={`${business.name} home`} className="flex items-center gap-2.5 rounded-lg text-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700">
          <span className="grid size-10 place-items-center rounded-xl bg-pine text-white"><Mountain aria-hidden="true" className="size-5" /></span>
          <span className="leading-tight"><span className="block font-serif text-sm font-semibold min-[360px]:text-base sm:text-lg">Hello Travel</span><span className="hidden text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 min-[360px]:block">India · Kashmir</span></span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className="text-sm font-semibold text-slate-700 transition-colors hover:text-pine focus-visible:rounded-sm">{link.label}</Link>)}
          <TripPlannerDialog trigger={<Button>Plan My Trip <span aria-hidden="true">↗</span></Button>} />
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <TripPlannerDialog trigger={<Button size="sm" className="max-[359px]:px-2 max-[359px]:text-xs">Plan My Trip</Button>} />
          <Dialog>
            <DialogTrigger asChild><Button variant="secondary" size="icon" className="max-[359px]:size-10 max-[359px]:min-h-10" aria-label="Open navigation menu"><Menu aria-hidden="true" className="size-5" /></Button></DialogTrigger>
            <DialogContent className="left-auto right-0 top-0 h-dvh max-h-dvh w-[min(88vw,24rem)] max-w-none translate-x-0 translate-y-0 rounded-none rounded-l-3xl p-7 pt-16">
              <DialogTitle className="font-serif text-2xl text-pine">Explore Kashmir</DialogTitle>
              <DialogDescription>Find a place, a ride, or a local to help plan.</DialogDescription>
              <div className="mt-4 grid gap-2">
                {links.map((link) => <DialogClose key={link.href} asChild><Link href={link.href} className="rounded-xl px-4 py-3 font-semibold text-slate-800 hover:bg-slate-100">{link.label}</Link></DialogClose>)}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </nav>
    </header>
  );
}
