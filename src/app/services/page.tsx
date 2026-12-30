import type { Metadata } from "next";
import { getSiteSettings, listServices } from "@/lib/db";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website Design & Development, Mobile Apps, UI/UX, Software Engineering, E-commerce, Digital Marketing, SEO & Branding, and AI Automation.",
};

export default function ServicesPage() {
  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="bg-white">
      <section className="border-b border-black/10 py-16 sm:py-24 swiss-grid-bg">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
            CAPABILITIES &amp; SOLUTIONS
          </p>
          <SplitTextReveal
            text="EIGHT DISCIPLINES. ONE INTEGRATED STUDIO."
            as="h1"
            className="font-display text-6xl sm:text-7xl lg:text-8xl max-w-5xl text-[#111111]"
          />
          <p className="max-w-2xl text-lg leading-relaxed text-[#191919]/80">
            Select any discipline below to explore deliverables, architecture,
            typical timelines, and investment ranges.
          </p>
        </div>
      </section>

      <ServicesSection services={services} showAllLink={false} />
      <ProcessSection compact />
      <ContactSection settings={settings} services={services} />
    </div>
  );
}
