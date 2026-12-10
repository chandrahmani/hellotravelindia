import { MessageCircle, Phone } from "lucide-react";
import { business, primaryPhoneHref, whatsappHref } from "@/data/business";

export function MobileQuickActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(15,61,62,.08)] backdrop-blur-lg md:hidden">
      <a href={primaryPhoneHref} aria-label={`Call ${business.phones[0]}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-pine/20 bg-white px-3 text-sm font-bold text-pine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"><Phone aria-hidden="true" className="size-4" /> Call us</a>
      <a href={`${whatsappHref}?text=${encodeURIComponent("Hello, I’d like help planning a Kashmir trip.")}`} target="_blank" rel="noreferrer" aria-label={`Start a WhatsApp enquiry with ${business.phones[0]}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-pine px-3 text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"><MessageCircle aria-hidden="true" className="size-4" /> WhatsApp us</a>
    </div>
  );
}
