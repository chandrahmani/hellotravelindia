import Image from "next/image";
import type { Metadata } from "next";
import { HeartHandshake, MapPin, Users } from "lucide-react";
import { PageShell } from "@/components/page-shell";

const title = "The People Behind Your Kashmir Story | Hello Travel India";
const description = "Get to know Hello Travel India, a local Srinagar team helping guests discover Kashmir with thoughtful planning, warm hospitality, and local know-how.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/about" }, openGraph: { title, description, url: "/about", type: "website" } };

const memories = [
  { src: "382.jpg", alt: "A group of Hello Travel India guests together in a forested Kashmir mountain town", caption: "A day out together", shape: "md:col-span-2 md:row-span-2" },
  { src: "367.jpg", alt: "A family posing in a bright green meadow beneath the Kashmir mountains", caption: "Mountain air and family time", shape: "" },
  { src: "40.jpg", alt: "Guests sharing a meal with their local travel host", caption: "Good food, good company", shape: "" },
  { src: "790e124d-8f07-4a4a-af5d-c14eecd39cc6-1_all_8231.jpg", alt: "Four friends smiling together on a sunny Kashmir trip", caption: "Friends on the road", shape: "md:col-span-2" },
  { src: "790e124d-8f07-4a4a-af5d-c14eecd39cc6-1_all_8232.jpg", alt: "A group of guests enjoying a snowy mountain day", caption: "A snow day to remember", shape: "md:col-span-2" },
  { src: "790e124d-8f07-4a4a-af5d-c14eecd39cc6-1_all_8234.jpg", alt: "Two travellers visiting a white stupa in the mountains", caption: "Little moments along the way", shape: "" },
  { src: "82.jpg", alt: "Travellers smiling together beside snow-covered Himalayan peaks", caption: "Together in the Himalayas", shape: "" },
  { src: "790e124d-8f07-4a4a-af5d-c14eecd39cc6-1_all_8449.jpg", alt: "Guests taking in a wide view over a mountain town", caption: "A view worth the stop", shape: "md:col-span-2" },
  { src: "246.jpg", alt: "Hello Travel India guests sharing a moment on their Kashmir journey", caption: "A Kashmir memory", shape: "" },
  { src: "424.jpg", alt: "Guests exploring the mountain scenery together", caption: "Out exploring", shape: "" },
  { src: "1264.jpg", alt: "A happy group of guests on a trip with Hello Travel India", caption: "The people make the trip", shape: "md:col-span-2" },
];

export default function AboutPage() {
  return <PageShell>
    <section aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-pine px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        <div aria-hidden="true" className="absolute -right-20 -top-32 size-96 rounded-full border border-white/10" />
        <div aria-hidden="true" className="absolute -right-4 -top-16 size-64 rounded-full border border-white/10" />
        <div className="relative max-w-4xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-200"><MapPin aria-hidden="true" className="size-3.5" /> Rooted in Srinagar</p>
          <h1 id="about-title" className="mt-6 max-w-4xl font-serif text-5xl leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">The best part of Kashmir is the people you meet along the way.</h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">We’re Hello Travel India, a local team in Srinagar. We make it easier to find your own rhythm in Kashmir, with thoughtful planning, clear communication, and a warm welcome at every turn.</p>
          <a href="#guest-memories" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-amber-700 px-6 text-sm font-semibold text-white transition hover:bg-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">Meet our happy guests <span aria-hidden="true" className="ml-2">↓</span></a>
        </div>
        <p aria-hidden="true" className="absolute bottom-7 right-8 hidden font-serif text-8xl text-white/10 lg:block">Kashmir</p>
      </div>
    </section>

    <section aria-label="What guides us" className="mx-auto grid max-w-7xl gap-5 px-5 pb-16 sm:px-8 sm:pb-24 md:grid-cols-3">
      <article className="rounded-3xl bg-[#edf3f0] p-7 sm:p-8"><HeartHandshake aria-hidden="true" className="size-7 text-amber-700" /><h2 className="mt-5 font-serif text-2xl text-pine">Hospitality comes first</h2><p className="mt-3 text-sm leading-6 text-slate-600">The welcome matters as much as the itinerary. We stay close, communicate clearly, and help the valley feel approachable.</p></article>
      <article className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-8"><MapPin aria-hidden="true" className="size-7 text-pine" /><h2 className="mt-5 font-serif text-2xl text-pine">We know our home</h2><p className="mt-3 text-sm leading-6 text-slate-600">Our routes, drivers, and recommendations come from everyday knowledge of Srinagar and the surrounding valleys.</p></article>
      <article className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-8"><Users aria-hidden="true" className="size-7 text-pine" /><h2 className="mt-5 font-serif text-2xl text-pine">Your trip, your pace</h2><p className="mt-3 text-sm leading-6 text-slate-600">Families, couples, friends, and teams all need a different rhythm. We listen before we recommend.</p></article>
    </section>

    <section id="guest-memories" aria-labelledby="guest-memories-title" className="bg-[#f0f2ed] px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Real trips, real smiles</p><h2 id="guest-memories-title" className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-pine sm:text-5xl">Our happy guests memories</h2></div>
          <p className="max-w-md text-sm leading-6 text-slate-600">A few snapshots from the journeys we’ve been lucky enough to share. Thank you for making Hello Travel India part of your Kashmir story.</p>
        </div>
        <div className="grid auto-rows-[210px] gap-3 sm:auto-rows-[250px] sm:grid-cols-2 sm:gap-4 lg:auto-rows-[230px] lg:grid-cols-4">
          {memories.map((memory, index) => <figure key={memory.src} className={`group relative overflow-hidden rounded-2xl bg-pine shadow-sm ${memory.shape}`}>
            <Image src={`/guest-memories/${memory.src}`} alt={memory.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" priority={index < 2} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent px-5 pb-5 pt-14 font-medium text-white">{memory.caption}</figcaption>
          </figure>)}
        </div>
      </div>
    </section>

    <section aria-labelledby="office-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-8 rounded-[2rem] border border-pine/10 bg-white p-7 sm:p-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-16 lg:p-14">
        <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">A local welcome</p><h2 id="office-title" className="mt-3 font-serif text-3xl leading-tight text-pine sm:text-4xl">Come say hello in Srinagar.</h2></div>
        <p className="leading-7 text-slate-600">Hello Travel India<br />Nowgam, near Railway Station<br />Srinagar, Jammu &amp; Kashmir 190015</p>
      </div>
    </section>
  </PageShell>;
}
