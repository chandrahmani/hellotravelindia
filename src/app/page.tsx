import Image from "next/image";
import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, CarFront, Check, Compass, MapPin, Mountain, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MobileQuickActions } from "@/components/mobile-quick-actions";
import { TripPlannerDialog } from "@/components/trip-planner-dialog";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";

export function generateMetadata(): Metadata {
  return {
    title: "Private Kashmir Tours & Cabs",
    description: "Discover Kashmir with thoughtful private tours, trusted local hosts, and comfortable cabs from Hello Travel India, Srinagar.",
    openGraph: {
      title: "Hello Travel India | Private Kashmir Tours & Cabs",
      description: "Your Kashmir story, thoughtfully planned by local hosts in Srinagar.",
      url: "/",
      images: [{ url: "/opengraph-image" }],
    },
  };
}

const destinationImages = [
  { title: "Dal Lake", subtitle: "Srinagar · Still mornings", image: "photo-1595815771614-ade9d652a65d", position: "center" },
  { title: "Gulmarg", subtitle: "Meadows · Mountain air", image: "photo-1516026672322-bc52d61a55d5", position: "center" },
  { title: "Pahalgam", subtitle: "Pine valleys · River trails", image: "photo-1500530855697-b586d89ba3ee", position: "center" },
  { title: "Sonmarg", subtitle: "Glaciers · Open skies", image: "photo-1519681393784-d120267933ba", position: "center" },
  { title: "Doodhpathri", subtitle: "Quiet meadows · Local life", image: "photo-1470770841072-f978cf4d019e", position: "center" },
  { title: "Gurez Valley", subtitle: "Farther north · Worth the road", image: "photo-1464822759023-fed622ff2c3b", position: "center" },
];

const benefits = [
  { icon: Compass, title: "Made around you", copy: "Unhurried days and thoughtful routes, shaped around the way you like to travel." },
  { icon: CarFront, title: "A ride you can trust", copy: "Private cabs, experienced local drivers, and room for the whole journey." },
  { icon: Sparkles, title: "Warm local hosting", copy: "Real advice from Srinagar, from the best time to leave to the chai stop worth making." },
];

const cars = [
  { name: "Comfort sedan", note: "A smooth choice for couples and small families.", passengers: "Up to 4 guests", image: "photo-1549317661-bd32c8ce0db2" },
  { name: "Spacious SUV", note: "More room for mountain roads, luggage, and everyone along.", passengers: "Up to 6 guests", image: "photo-1519641471654-76ce0107ad1b" },
];

function photoUrl(id: string, width = 1000) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
}

export default function HomePage() {
  return (
    <>
      <a href="#main-content" className="fixed left-3 top-3 z-[60] -translate-y-16 rounded-lg bg-white px-4 py-3 font-semibold text-pine shadow-lg focus:translate-y-0">Skip to content</a>
      <Navbar />
      <main id="main-content" className="overflow-hidden pb-24 md:pb-0">
        <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[740px] items-end bg-pine pt-32 sm:min-h-[780px] lg:min-h-[850px]">
          <Image
            src={photoUrl("photo-1470770841072-f978cf4d019e", 2200)}
            alt="A quiet alpine lake nestled among the Kashmir Himalaya"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#092d2f]/90 via-[#092d2f]/55 to-[#092d2f]/5" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#092d2f]/55 via-transparent to-[#092d2f]/10" />
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 lg:grid-cols-[1fr_320px] lg:items-end lg:pb-24">
            <div className="max-w-3xl text-white">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md"><MapPin aria-hidden="true" className="size-3.5 text-amber-300" /> Locally hosted in Srinagar</p>
              <h1 id="hero-title" className="max-w-3xl font-serif text-5xl leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">Find your own pace in <span className="text-amber-300">Kashmir.</span></h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">Beautiful valleys, easy private rides, and a local team that makes the whole journey feel like yours.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <TripPlannerDialog trigger={<Button variant="amber" className="min-h-12 px-6">Plan My Trip <ArrowUpRight aria-hidden="true" className="size-4" /></Button>} />
                <a href="#destinations" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/45 px-6 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">Explore destinations <ArrowDown aria-hidden="true" className="size-4" /></a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-white/80">
                <span className="inline-flex items-center gap-2"><Check aria-hidden="true" className="size-4 text-amber-300" /> Private cabs</span>
                <span className="inline-flex items-center gap-2"><Check aria-hidden="true" className="size-4 text-amber-300" /> Local knowledge</span>
                <span className="inline-flex items-center gap-2"><Check aria-hidden="true" className="size-4 text-amber-300" /> Your pace, always</span>
              </div>
            </div>
            <aside className="hidden rounded-3xl border border-white/20 bg-white/10 p-5 text-white shadow-xl backdrop-blur-xl lg:block">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Start with a feeling</p>
              <p className="mt-3 font-serif text-2xl leading-snug">A lake at first light. A road with no rush.</p>
              <p className="mt-3 text-sm leading-6 text-white/75">Tell us what you imagine. We’ll help you find the way there.</p>
            </aside>
          </div>
          <div className="absolute bottom-0 left-0 right-0 hidden h-8 rounded-t-[2rem] bg-background lg:block" aria-hidden="true" />
        </section>

        <section id="about" aria-labelledby="promise-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-20">
            <FadeIn>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Travel that feels like Kashmir</p>
              <h2 id="promise-title" className="mt-4 max-w-xl font-serif text-4xl leading-tight text-pine sm:text-5xl">A little less itinerary. <span className="text-slate-500">A little more belonging.</span></h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">Hello Travel India brings together private transport and the kind of local care that lets you settle in. We make the logistics feel light, so you can be present for the valley around you.</p>
            </FadeIn>
            <div className="grid gap-4 sm:grid-cols-3">
              {benefits.map(({ icon: Icon, title, copy }, index) => (
                <FadeIn key={title} delay={index * 0.08}>
                  <article className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgba(15,61,62,.04)] sm:p-6">
                    <span className="grid size-11 place-items-center rounded-xl bg-[#edf4f1] text-pine"><Icon aria-hidden="true" className="size-5" /></span>
                    <h3 className="mt-5 font-serif text-xl text-pine">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        <section id="destinations" aria-labelledby="destinations-title" className="bg-[#f0f2ed] py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">A valley of its own worlds</p>
                <h2 id="destinations-title" className="mt-3 font-serif text-4xl text-pine sm:text-5xl">Where will Kashmir take you?</h2>
                <p className="mt-3 max-w-2xl text-slate-600">Every turn has a different kind of quiet. Start with the places you’ve dreamed of, and we’ll help with the rest.</p>
              </div>
              <TripPlannerDialog trigger={<Button variant="secondary" className="self-start sm:self-auto">Help me choose <ArrowUpRight aria-hidden="true" className="size-4" /></Button>} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {destinationImages.map((destination, index) => (
                <FadeIn key={destination.title} delay={(index % 3) * 0.06}>
                  <article className="group relative h-[290px] overflow-hidden rounded-2xl bg-pine shadow-sm sm:h-[330px]">
                    <Image src={photoUrl(destination.image, 900)} alt={`${destination.title} landscape in Kashmir`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" style={{ objectPosition: destination.position }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300">{destination.subtitle}</p>
                      <h3 className="mt-2 font-serif text-3xl">{destination.title}</h3>
                    </div>
                    <TripPlannerDialog trigger={<button type="button" aria-label={`Plan a trip to ${destination.title}`} className="absolute inset-0 border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-amber-400" />} />
                  </article>
                </FadeIn>
              ))}
            </div>
            <p className="mt-5 text-xs text-slate-500">Choose any place to start a trip enquiry. Our team can help shape a route around more than one destination.</p>
          </div>
        </section>

        <section id="fleet" aria-labelledby="fleet-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Your road, your rhythm</p>
              <h2 id="fleet-title" className="mt-3 font-serif text-4xl leading-tight text-pine sm:text-5xl">The right ride makes all the difference.</h2>
              <p className="mt-5 leading-7 text-slate-600">From Srinagar’s old lanes to wide-open mountain roads, travel with a private driver who knows the route and leaves room for the unexpected stop.</p>
              <div className="mt-7 grid gap-3 text-sm text-slate-700">
                <p className="flex items-center gap-3"><ShieldCheck aria-hidden="true" className="size-5 text-pine" /> Experienced local drivers</p>
                <p className="flex items-center gap-3"><Users aria-hidden="true" className="size-5 text-pine" /> Room for your group and luggage</p>
                <p className="flex items-center gap-3"><Mountain aria-hidden="true" className="size-5 text-pine" /> Flexible stops along the way</p>
              </div>
              <TripPlannerDialog trigger={<Button className="mt-8">Find my ride <ArrowUpRight aria-hidden="true" className="size-4" /></Button>} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {cars.map((car) => (
                <article key={car.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <div className="relative h-52 bg-slate-100">
                    <Image src={photoUrl(car.image, 800)} alt={car.name} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-700">Private cab</p>
                    <h3 className="mt-2 font-serif text-2xl text-pine">{car.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{car.note}</p>
                    <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-700"><Users aria-hidden="true" className="size-4 text-pine" />{car.passengers}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="closing-title" className="px-5 pb-16 sm:px-8 sm:pb-24">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-pine px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">The valley is calling</p>
            <h2 id="closing-title" className="mx-auto mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">Come for the mountains. Leave with a little more.</h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/75">A good trip starts with a conversation. Tell us what you’re looking for and we’ll take it from there.</p>
            <TripPlannerDialog trigger={<Button variant="amber" className="mt-8">Start a conversation <ArrowUpRight aria-hidden="true" className="size-4" /></Button>} />
          </div>
        </section>
      </main>
      <Footer />
      <MobileQuickActions />
    </>
  );
}
