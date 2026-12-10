import Image from "next/image";
import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, MapPin, Star } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MobileQuickActions } from "@/components/mobile-quick-actions";
import { TripPlannerDialog } from "@/components/trip-planner-dialog";
import { QuickEnquiryBar } from "@/components/quick-enquiry-bar";
import { PackageGrid } from "@/components/package-grid";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";
import { business } from "@/data/business";

export function generateMetadata(): Metadata {
  return { title: "Private Kashmir Tours, Houseboats & Cabs", description: "Curated Kashmir tours, heritage houseboat stays, and reliable chauffeur-driven cabs crafted by locals in Srinagar.", openGraph: { title: "Hello Travel India | Experience Kashmir Beyond the Postcard", description: "Curated private journeys, houseboat stays, and trusted local cabs across Kashmir.", url: "/", images: [{ url: "/opengraph-image" }] } };
}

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
      <section id="packages" aria-labelledby="packages-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24"><div className="mb-10 max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Thoughtful routes, beautifully paced</p><h2 id="packages-title" className="mt-3 font-serif text-4xl leading-tight text-pine sm:text-5xl">Signature Kashmir tour packages.</h2><p className="mt-4 leading-7 text-slate-600">Start with a well-loved route or use it as a starting point. Every package can be shaped around your dates, stay style, and the way you like to travel.</p></div><PackageGrid /></section>
      <section aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24"><div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">A valley in four frames</p><h2 id="gallery-title" className="mt-3 font-serif text-4xl text-pine sm:text-5xl">Come closer to Kashmir.</h2></div><p className="max-w-sm text-sm leading-6 text-slate-600">Some places are best understood slowly—with a little time, a good driver, and the freedom to stop.</p></div><div className="grid auto-rows-[180px] gap-4 sm:auto-rows-[220px] md:grid-cols-4 md:grid-rows-2">{gallery.map((item, index) => <FadeIn key={item.title} delay={index * .05}><figure className={`group relative h-full overflow-hidden rounded-2xl bg-pine ${item.className}`}><Image src={photoUrl(item.image, 1200)} alt={`${item.title} in Kashmir`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-5 pt-12 text-white"><span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">{item.caption}</span><span className="mt-1 block font-serif text-2xl">{item.title}</span></figcaption></figure></FadeIn>)}</div></section>
      <section aria-labelledby="reviews-title" className="bg-[#f0f2ed] px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-7xl"><div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Kind words from our guests</p><h2 id="reviews-title" className="mt-3 max-w-2xl font-serif text-4xl leading-tight text-pine sm:text-5xl">Memories that travel home with you.</h2></div><a href={business.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-pine/20 bg-white px-5 text-sm font-semibold text-pine transition hover:bg-pine hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700">More Google reviews <ArrowUpRight className="size-4" /></a></div><div className="grid gap-5 md:grid-cols-2">{[{ quote: "I gave group to Hello travel india for Ladakh service was excellent.", name: "Insha Shafi" }, { quote: "He made us feel comfortable throughout the journey and treated us like family.", name: "Irfan Bhat" }].map((review) => <figure key={review.name} className="flex min-h-64 flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm sm:p-9"><div><div aria-label="5 out of 5 stars" className="flex gap-1 text-amber-500">{Array.from({ length: 5 }, (_, index) => <Star key={index} aria-hidden="true" className="size-4 fill-current" />)}</div><blockquote className="mt-6 font-serif text-2xl leading-snug text-pine">“{review.quote}”</blockquote></div><figcaption className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5"><span className="text-sm font-bold text-slate-700">{review.name}</span><span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500"><span className="grid size-5 place-items-center rounded-full bg-[#4285f4] text-[11px] font-bold text-white">G</span> Google review</span></figcaption></figure>)}</div></div></section>
      <section id="contact" aria-labelledby="contact-title" className="px-5 pb-16 sm:px-8 sm:pb-24"><div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[2rem] bg-pine px-7 py-10 text-white sm:flex-row sm:items-end sm:justify-between sm:px-12 sm:py-14"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Your Kashmir, your way</p><h2 id="contact-title" className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">A good trip starts with one conversation.</h2><p className="mt-4 leading-7 text-white/75">Tell us what you’re imagining. We’ll help shape the rest.</p></div><TripPlannerDialog trigger={<Button variant="amber" className="shrink-0">Let’s plan together <ArrowUpRight className="size-4" /></Button>} /></div></section>
    </main>
    <Footer />
    <MobileQuickActions />
  </>;
}
