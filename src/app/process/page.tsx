import type { Metadata } from "next";
import { getSiteSettings, listServices } from "@/lib/db";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Explore our six-stage digital design and engineering process from Discovery & Research to Launch & Support.",
};

export default function ProcessPage() {
  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="bg-white">
      <section className="border-b border-black/10 py-16 sm:py-24 swiss-grid-bg">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
            HOW WE SHIP
          </p>
          <SplitTextReveal
            text="DISCIPLINED PROCESS. ZERO SURPRISES."
            as="h1"
            className="font-display text-6xl sm:text-7xl lg:text-8xl max-w-5xl text-[#111111]"
          />
          <p className="max-w-2xl text-lg leading-relaxed text-[#191919]/80">
            Every engagement follows a six-stage cadence combining Swiss design
            reviews, weekly live staging deployments, and strict performance QA.
          </p>
        </div>
      </section>

      <ProcessSection />
      <ContactSection settings={settings} services={services} />
    </div>
  );
}
