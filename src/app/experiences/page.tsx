import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Clock3, MapPin, Waves } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MobileQuickActions } from "@/components/mobile-quick-actions";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Dal Lake Shikara Boat Ride in Srinagar | From ₹800 per Hour",
  description: "Book a traditional shikara boat ride on Dal Lake, Srinagar with Hello Travel India. Enjoy houseboat, garden and Zabarwan mountain views from ₹800 per hour.",
  alternates: { canonical: "/experiences" },
  openGraph: {
    title: "Dal Lake Shikara Boat Ride | Hello Travel India",
    description: "Experience Srinagar from the water on a traditional Dal Lake shikara ride, from ₹800 per hour.",
    url: "/experiences",
    images: [{ url: "/experiences/dal-lake-shikara-snowy-himalayas.png" }],
  },
};

const whatsappLink = `https://wa.me/${business.phones[0].replace(/\D/g, "")}?text=${encodeURIComponent("Hello Hello Travel India, I would like to enquire about a Dal Lake shikara boat ride at ₹800 per hour. Please share availability and details.")}`;

export default function ExperiencesPage() {
  return <>
    <Navbar />
    <main id="main-content" className="pb-24 pt-28 md:pb-0 sm:pt-32">
      <section aria-labelledby="experience-title" className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-pine"><ArrowLeft className="size-4" /> Back to home</Link>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#f0f2ed] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-800"><Waves aria-hidden="true" className="size-4" /> Kashmir experiences · Srinagar</p>
            <h1 id="experience-title" className="mt-5 max-w-2xl font-serif text-5xl leading-[1.05] tracking-tight text-pine sm:text-6xl">A Dal Lake shikara ride, at your own pace.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Experience Srinagar from the water on a traditional shikara boat ride across Dal Lake. Drift past houseboats and lakeside gardens, take in the Zabarwan mountain views, and enjoy a slower side of Kashmir with Hello Travel India.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-amber-700 px-6 text-sm font-semibold text-white transition hover:bg-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2">Ask about availability <ArrowUpRight className="size-4" /></a>
              <span className="font-serif text-3xl text-pine">₹800 <span className="font-sans text-sm font-medium text-slate-500">per hour</span></span>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-500">Enquire directly to confirm your preferred timing, ride duration and arrangements.</p>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-pine shadow-xl">
            <Image src="/experiences/dal-lake-shikara-snowy-himalayas.png" alt="Traditional colourful shikara boats on Dal Lake with the snow-covered Kashmir Himalayas in the background" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent px-6 pb-6 pt-16 text-sm font-semibold text-white"><MapPin aria-hidden="true" className="mr-1 inline size-4 text-amber-300" /> Dal Lake, Srinagar, Kashmir</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="ride-details-title" className="bg-[#f0f2ed] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">A classic Srinagar outing</p><h2 id="ride-details-title" className="mt-3 font-serif text-4xl leading-tight text-pine">See Dal Lake from the water.</h2></div>
          <div className="space-y-5 text-base leading-7 text-slate-600">
            <p>A shikara ride is one of the most memorable ways to experience Dal Lake. From the comfort of your boat, watch the lake’s daily rhythm unfold around houseboats, floating gardens and the mountain-lined horizon. The changing light gives every ride its own mood, from calm morning reflections to warm evening colours.</p>
            <p>Whether you are visiting Srinagar as a couple, with family or travelling with friends, an hourly ride gives you time to relax, take photographs and enjoy the scenery. Hello Travel India can help arrange your boat ride and share the latest availability for your visit.</p>
            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <div className="flex gap-3 rounded-2xl bg-white p-5"><Clock3 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-700" /><div><h3 className="font-semibold text-pine">Hourly pricing</h3><p className="mt-1 text-sm leading-6">₹800 per hour. Ask us to confirm the total for your planned duration.</p></div></div>
              <div className="flex gap-3 rounded-2xl bg-white p-5"><MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-700" /><div><h3 className="font-semibold text-pine">Dal Lake, Srinagar</h3><p className="mt-1 text-sm leading-6">Enjoy views of houseboats, gardens and the surrounding mountains.</p></div></div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="boat-gallery-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">On the lake</p><h2 id="boat-gallery-title" className="mt-3 font-serif text-4xl text-pine">A little more time on Dal Lake.</h2></div>
        <div className="grid gap-5 md:grid-cols-2">
          <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-pine"><Image src="/experiences/dal-lake-shikara-ride.png" alt="Visitors riding a traditional shikara on the blue waters of Dal Lake in Srinagar" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></figure>
          <div className="flex flex-col justify-center rounded-3xl bg-pine p-8 text-white sm:p-12"><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Plan your lake experience</p><h2 className="mt-4 max-w-lg font-serif text-4xl leading-tight sm:text-5xl">Make room for a slower Kashmir moment.</h2><p className="mt-5 max-w-lg leading-7 text-white/75">Tell us when you would like to go and we’ll help you check the details for your Dal Lake shikara ride.</p><a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-amber-700 px-6 text-sm font-semibold text-white transition hover:bg-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-pine">Enquire on WhatsApp <ArrowUpRight className="size-4" /></a></div>
        </div>
      </section>
    </main>
    <Footer />
    <MobileQuickActions />
  </>;
}
