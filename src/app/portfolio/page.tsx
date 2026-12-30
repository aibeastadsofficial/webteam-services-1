import type { Metadata } from "next";
import { getSiteSettings, listProjects, listServices } from "@/lib/db";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { PortfolioGridClient } from "@/components/sections/PortfolioGridClient";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore featured e-commerce platforms, creative agency websites, mobile apps, SaaS dashboards, branding systems, and 3D WebGL flagships.",
};

export default function PortfolioPage() {
  const settings = getSiteSettings();
  const projects = listProjects();
  const services = listServices();

  return (
    <div className="bg-white">
      <section className="border-b border-black/10 py-16 sm:py-24 swiss-grid-bg">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
            CASE STUDIES &amp; ARCHIVE
          </p>
          <SplitTextReveal
            text="WORK BUILT TO COMMAND ATTENTION"
            as="h1"
            className="font-display text-6xl sm:text-7xl lg:text-8xl max-w-5xl text-[#111111]"
          />
          <p className="max-w-2xl text-lg leading-relaxed text-[#191919]/80">
            Interactive platforms, headless storefronts, SaaS interfaces, and
            3D brand experiences crafted for measurable growth.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <PortfolioGridClient projects={projects} />
        </div>
      </section>

      <ContactSection settings={settings} services={services} />
    </div>
  );
}
