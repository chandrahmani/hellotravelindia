import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { PackageDetail } from "@/components/package-detail";
import packageData from "@/data/packages/kashmir-tour-package-4n5d.json";

export const metadata: Metadata = {
  title: "Kashmir Valley Highlights | 4 Nights / 5 Days",
  description: "A 5 day Kashmir tour covering Srinagar, Sonamarg, Pahalgam and Gulmarg, with Hotel Royal Arabia, breakfast, dinner and Shikara ride.",
  alternates: { canonical: "/packages/kashmir-tour-package-4n5d" },
};

export default function KashmirTourPackagePage() {
  return <PageShell><PackageDetail packageData={packageData} /></PageShell>;
}
