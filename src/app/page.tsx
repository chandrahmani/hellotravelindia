import Image from "next/image";
import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, Check, Compass, Headphones, MapPin, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MobileQuickActions } from "@/components/mobile-quick-actions";
import { TripPlannerDialog } from "@/components/trip-planner-dialog";
import { QuickEnquiryBar } from "@/components/quick-enquiry-bar";
import { PackageGrid } from "@/components/package-grid";
import { ContactEnquiryForm } from "@/components/contact-enquiry-form";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";
import { business } from "@/data/business";

export function generateMetadata(): Metadata {
  return { title: "Private Kashmir Tours, Houseboats & Cabs", description: "Curated Kashmir tours, heritage houseboat stays, and reliable chauffeur-driven cabs crafted by locals in Srinagar.", openGraph: { title: "Hello Travel India | Experience Kashmir Beyond the Postcard", description: "Curated private journeys, houseboat stays, and trusted local cabs across Kashmir.", url: "/", images: [{ url: "/opengraph-image" }] } };
}

const trustPillars = [
  { icon: MapPin, title: "Srinagar-Based Local Team", copy: "Advice from people who know the valley intimately." },
  { icon: ShieldCheck, title: "Well-Maintained Private Fleet", copy: "Clean, comfortable vehicles ready for mountain roads." },
  { icon: Compass, title: "100% Customisable Itineraries", copy: "Your pace, your priorities, your Kashmir." },
  { icon: Headphones, title: "24/7 On-Trip Ground Support", copy: "A real local contact whenever you need one." },
];
const fleet = [
  { name: "Comfort Sedan", model: "Dzire / Etios", meta: "4 Pax", use: "Ideal for couples & airport pickups", image: "photo-1549317661-bd32c8ce0db2" },
  { name: "Premium SUV", model: "Innova Crysta", meta: "6–7 Pax", use: "Best for families & mountain comfort", image: "photo-1519641471654-76ce0107ad1b" },
  { name: "Group Traveller", model: "Tempo Traveller", meta: "12–17 Seater", use: "Ideal for large groups & corporate tours", image: "photo-1517457373958-b7bdd4587205" },
];
const gallery = [
  { title: "Dal Lake", caption: "Srinagar · Still mornings", image: "photo-1595815771614-ade9d652a65d", className: "md:col-span-2 md:row-span-2" },
  { title: "Gulmarg Snowfall", caption: "Meadows · Mountain air", image: "photo-1516026672322-bc52d61a55d5", className: "md:col-span-1" },
  { title: "Pahalgam Valley", caption: "Pine valleys · River trails", image: "photo-1500530855697-b586d89ba3ee", className: "md:col-span-1" },
  { title: "Sonmarg", caption: "Glaciers · Open skies", image: "photo-1519681393784-d120267933ba", className: "md:col-span-2" },
];
function photoUrl(id: string, width = 1200) { return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`; }

export default function HomePage() {
  return <>
    <a href="#main-content" className="fixed left-3 top-3 z-[60] -translate-y-16 rounded-lg bg-white px-4 py-3 font-semibold text-pine shadow-lg focus:translate-y-0">Skip to content</a>
    <Navbar />
    <main id="main-content" className="overflow-hidden pb-24 md:pb-0">
      <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[720px] items-end bg-pine pt-32 sm:min-h-[780px] lg:min-h-[840px]">
        <Image src={photoUrl("photo-1470770841072-f978cf4d019e", 2200)} alt="A quiet alpine lake nestled among the Kashmir Himalaya" fill priority sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#092d2f]/95 via-[#092d2f]/60 to-[#092d2f]/10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#092d2f]/70 via-transparent to-[#092d2f]/10" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 lg:pb-24"><div className="max-w-4xl text-white">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur-md"><MapPin aria-hidden="true" className="size-3.5 text-amber-300" /> Locally hosted in Srinagar</p>
          <h1 id="hero-title" className="max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Experience Kashmir <span className="text-amber-300">Beyond the Postcard.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 sm:text-xl sm:leading-8">Curated private tours, heritage houseboat stays, and reliable chauffeur-driven cabs across Srinagar, Gulmarg, Pahalgam, and Sonmarg—crafted by locals who know every valley turn.</p>
          <div className="mt-8 flex flex-wrap gap-3"><TripPlannerDialog trigger={<Button variant="amber" className="min-h-12 px-6">Plan My Trip <ArrowUpRight className="size-4" /></Button>} /><a href="#packages" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/45 px-6 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">Explore packages <ArrowDown className="size-4" /></a></div>
        </div></div>
      </section>
      <QuickEnquiryBar />
      <section aria-label="Our local advantage" className="border-b border-slate-200 bg-white"><div className="mx-auto grid max-w-7xl gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">{trustPillars.map(({ icon: Icon, title, copy }) => <article key={title} className="bg-white px-5 py-6 sm:px-7"><Icon aria-hidden="true" className="size-6 text-pine" /><h2 className="mt-4 text-sm font-bold text-pine">{title}</h2><p className="mt-1 text-sm leading-6 text-slate-500">{copy}</p></article>)}</div></section>
      <section id="packages" aria-labelledby="packages-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24"><div className="mb-10 max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Thoughtful routes, beautifully paced</p><h2 id="packages-title" className="mt-3 font-serif text-4xl leading-tight text-pine sm:text-5xl">Signature Kashmir tour packages.</h2><p className="mt-4 leading-7 text-slate-600">Start with a well-loved route or use it as a starting point. Every package can be shaped around your dates, stay style, and the way you like to travel.</p></div><PackageGrid /></section>
      <section id="fleet" aria-labelledby="fleet-title" className="bg-[#edf3f0] py-16 sm:py-24"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Comfort on every road</p><h2 id="fleet-title" className="mt-3 font-serif text-4xl leading-tight text-pine sm:text-5xl">Travel Kashmir in comfort.</h2><p className="mt-5 leading-7 text-slate-600">Hello Travel India owns and operates its own well-maintained vehicles. Our experienced local hill-driving chauffeurs know how to handle snow, narrow mountain roads, and long days with care.</p><div className="mt-6 flex items-center gap-3 text-sm font-semibold text-pine"><Check className="size-5 text-amber-700" /> Clean vehicles · local drivers · flexible routes</div><TripPlannerDialog trigger={<Button className="mt-7">Check cab rates / book transfer <ArrowUpRight className="size-4" /></Button>} /></div><div className="grid gap-4 md:grid-cols-3">{fleet.map((vehicle) => <article key={vehicle.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="relative h-40 bg-slate-100"><Image src={photoUrl(vehicle.image, 800)} alt={`${vehicle.name} ${vehicle.model}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /></div><div className="p-5"><p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">{vehicle.meta}</p><h3 className="mt-2 font-serif text-2xl text-pine">{vehicle.name}</h3><p className="mt-1 text-sm font-semibold text-slate-500">{vehicle.model}</p><p className="mt-3 text-sm leading-6 text-slate-600">{vehicle.use}</p></div></article>)}</div></div></div></section>
      <section aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24"><div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">A valley in four frames</p><h2 id="gallery-title" className="mt-3 font-serif text-4xl text-pine sm:text-5xl">Come closer to Kashmir.</h2></div><p className="max-w-sm text-sm leading-6 text-slate-600">Some places are best understood slowly—with a little time, a good driver, and the freedom to stop.</p></div><div className="grid auto-rows-[180px] gap-4 sm:auto-rows-[220px] md:grid-cols-4 md:grid-rows-2">{gallery.map((item, index) => <FadeIn key={item.title} delay={index * .05}><figure className={`group relative h-full overflow-hidden rounded-2xl bg-pine ${item.className}`}><Image src={photoUrl(item.image, 1200)} alt={`${item.title} in Kashmir`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-5 pt-12 text-white"><span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">{item.caption}</span><span className="mt-1 block font-serif text-2xl">{item.title}</span></figcaption></figure></FadeIn>)}</div></section>
      <section id="contact" aria-labelledby="contact-title" className="bg-[#f0f2ed] py-16 sm:py-24"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mb-10 max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">A simple beginning</p><h2 id="contact-title" className="mt-3 font-serif text-4xl leading-tight text-pine sm:text-5xl">Arrive in Srinagar stress-free.</h2><p className="mt-4 leading-7 text-slate-600">Three simple steps from your first message to your first view of the valley.</p></div><div className="grid gap-4 md:grid-cols-3">{[{ number: "01", title: "Share Your Dates", copy: "Tell us when you’re coming, who’s travelling, and what you’re hoping to feel." }, { number: "02", title: "Get a Custom Plan & Fleet Quote", copy: "We pair the route, stays, and vehicle to your exact trip—clearly and thoughtfully." }, { number: "03", title: "Arrive in Srinagar Stress-Free", copy: "Your local host and driver are ready, from airport pickup to the last goodbye." }].map((step) => <article key={step.number} className="rounded-2xl border border-slate-200 bg-white p-6"><span className="font-serif text-4xl text-amber-700">{step.number}</span><h3 className="mt-5 font-serif text-2xl text-pine">{step.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{step.copy}</p></article>)}</div><div className="mt-10 grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-start"><div className="rounded-3xl bg-pine p-6 text-white sm:p-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Speak to Srinagar</p><h3 className="mt-3 font-serif text-3xl">A real local person is one message away.</h3><div className="mt-8 grid gap-4 text-sm text-white/85"><a href="tel:+917006036459" className="hover:text-white">+91 7006036459</a><a href="tel:+919906755156" className="hover:text-white">+91 9906755156</a><a href={`mailto:${business.email}`} className="break-all hover:text-white">{business.email}</a><p className="leading-6 text-white/75">Nowgam (Near Railway Station), Srinagar, J&K 190015</p></div></div><ContactEnquiryForm /></div></div></section>
    </main>
    <Footer />
    <MobileQuickActions />
  </>;
}
