import type { Metadata } from "next";
import { getSiteSettings, listServices } from "@/lib/db";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a web design, mobile app, 3D flagship, SaaS, or AI automation project with our creative engineering studio.",
};

export default function ContactPage() {
  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="bg-white">
      <section className="border-b border-black/10 py-14 sm:py-20 swiss-grid-bg">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
            PROJECT ENQUIRIES
          </p>
          <SplitTextReveal
            text="START YOUR NEXT FLAGSHIP"
            as="h1"
            className="font-display text-6xl sm:text-7xl lg:text-8xl text-[#111111]"
          />
          <p className="max-w-2xl text-lg text-[#191919]/80">
            Share your project brief below, message us on WhatsApp, or email
            our studio partners directly.
          </p>
        </div>
      </section>

      <ContactSection settings={settings} services={services} />
    </div>
  );
}
