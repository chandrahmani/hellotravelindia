import Link from "next/link";
import { Mail, MapPin, Phone, Star } from "lucide-react";
import { business, primaryPhoneHref } from "@/data/business";
import { TripPlannerDialog } from "@/components/trip-planner-dialog";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand-logo";

export function Footer() {
  return (
    <footer id="contact" className="bg-[#102f30] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.25fr_1fr_1fr] md:py-20">
        <div>
          <Link href="/" aria-label={`${business.name} home`} className="inline-flex rounded-xl bg-white p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
            <BrandLogo className="h-[76px] w-[208px] rounded-lg" />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">Kashmir, at your pace. Thoughtful journeys and trusted private rides, hosted by people who call this valley home.</p>
          <TripPlannerDialog trigger={<Button variant="amber" className="mt-6">Plan your journey <span aria-hidden="true">↗</span></Button>} />
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Get in touch</h2>
          <address className="mt-5 grid gap-4 not-italic text-sm text-white/80">
            {business.phones.map((phone, index) => <a key={phone} href={index === 0 ? primaryPhoneHref : `tel:${phone.replace(/\D/g, "")}`} className="flex items-center gap-3 hover:text-white"><Phone aria-hidden="true" className="size-4 text-amber-300" />{phone}</a>)}
            <a href={`mailto:${business.email}`} className="flex items-center gap-3 break-all hover:text-white"><Mail aria-hidden="true" className="size-4 shrink-0 text-amber-300" />{business.email}</a>
            <a href={business.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white"><Star aria-hidden="true" className="size-4 text-amber-300" />View us on Google</a>
            <p className="flex items-start gap-3"><MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-amber-300" />{business.address}</p>
          </address>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Find your Kashmir</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-white/80">
            {business.destinations.map((destination) => <li key={destination}><Link href="/packages" className="hover:text-white">{destination}</Link></li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-4 text-xs text-white/60"><Link href="/#more-from-us" className="hover:text-white">More from us</Link><Link href="/privacy-policy" className="hover:text-white">Privacy</Link><Link href="/terms" className="hover:text-white">Terms</Link><Link href="/about" className="hover:text-white">About us</Link><Link href="/sitemap" className="hover:text-white">Sitemap</Link></div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 pb-20 pt-5 text-center text-xs text-white/75 md:pb-5">© {new Date().getFullYear()} {business.name}. Made with care in Kashmir. <span aria-hidden="true">·</span> Powered by <a href="https://webtechpie.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white">Webtechpie</a>.</div>
    </footer>
  );
}
