import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { PackageDetail } from "@/components/package-detail";
import packageData from "@/data/packages/complete-kashmir.json";

export const metadata: Metadata = {
  title: "Corporate Group Tour Kashmir | 3 Nights / 4 Days",
  description: "Explore Srinagar, Gulmarg and Sonamarg on a 4 day Kashmir group tour with Grand Kaiser Hotel, both Gulmarg Gondola phases and local guide.",
  alternates: { canonical: "/packages/complete-kashmir" },
};

export default function CompleteKashmirPage() {
  return <PageShell><PackageDetail packageData={packageData} /></PageShell>;
}
