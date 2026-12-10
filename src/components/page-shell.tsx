import { Footer } from "@/components/footer";
import { MobileQuickActions } from "@/components/mobile-quick-actions";
import { Navbar } from "@/components/navbar";

export function PageShell({ children }: { children: React.ReactNode }) {
  return <><Navbar /><main className="min-h-screen overflow-hidden pb-24 pt-32 md:pb-12">{children}</main><Footer /><MobileQuickActions /></>;
}
