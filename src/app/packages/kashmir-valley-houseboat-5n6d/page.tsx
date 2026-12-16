import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { PackageDetail } from "@/components/package-detail";
import packageData from "@/data/packages/kashmir-valley-houseboat-5n6d.json";

export const metadata: Metadata = {
  title: "Kashmir Valley & Dal Lake Houseboat | 5 Nights / 6 Days",
  description: "A six day Kashmir family itinerary through Srinagar, Sonamarg, Pahalgam and Gulmarg, including a Dal Lake houseboat night and Shikara ride.",
  alternates: { canonical: "/packages/kashmir-valley-houseboat-5n6d" },
};

export default function KashmirValleyHouseboatPage() {
  return <PageShell><PackageDetail packageData={packageData} /></PageShell>;
}
