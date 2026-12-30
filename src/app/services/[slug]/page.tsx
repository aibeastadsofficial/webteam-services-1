import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  getServiceBySlug,
  getSiteSettings,
  listProjects,
  listServices,
} from "@/lib/db";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const settings = getSiteSettings();
  const allServices = listServices();
  const relatedProjects = listProjects().slice(0, 3);

  const heroBg =
    service.colorTheme === "orange"
      ? "bg-[#FF5C00] text-white"
      : service.colorTheme === "blue"
        ? "bg-[#009FE3] text-[#111111]"
        : service.colorTheme === "black"
          ? "bg-[#111111] text-white"
          : "bg-white text-[#111111] border-b border-black/10";

  return (
    <div className="bg-white">
      {/* Service Hero */}
      <section className={`py-16 sm:py-24 ${heroBg}`}>
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] opacity-80 hover:opacity-100"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Services</span>
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-5">
              <SplitTextReveal
                text={service.title}
                as="h1"
                className="font-display text-6xl sm:text-7xl lg:text-8xl"
              />
              <p className="max-w-2xl text-lg sm:text-xl leading-relaxed opacity-90">
                {service.fullDesc}
              </p>
            </div>

            <div className="lg:col-span-4 border border-current/25 p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-current/20 pb-3">
                <span className="text-xs font-bold uppercase tracking-widest opacity-75">
                  Typical Timeline
                </span>
                <span className="font-display text-2xl">{service.timeline}</span>
              </div>
              <div className="flex items-center justify-between border-b border-current/20 pb-3">
                <span className="text-xs font-bold uppercase tracking-widest opacity-75">
                  Starting Investment
                </span>
                <span className="font-display text-2xl">
                  {service.startingPrice}
                </span>
              </div>
              <MagneticButton
                href="#contact-section"
                className="flex w-full items-center justify-center gap-2 bg-[#111111] px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-white hover:text-[#111111]"
              >
                <span>Request Scope Proposal</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Features, Deliverables & Stack */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="border border-black/15 p-8 space-y-5 bg-[#F4F4F4]">
            <h2 className="font-display text-3xl text-[#111111]">
              CORE CAPABILITIES
            </h2>
            <ul className="space-y-3.5">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-[#FF5C00] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-black/15 p-8 space-y-5 bg-white">
            <h2 className="font-display text-3xl text-[#111111]">
              KEY DELIVERABLES
            </h2>
            <ul className="space-y-3.5">
              {service.deliverables.map((d, i) => (
                <li
                  key={d}
                  className="flex items-baseline gap-3 border-b border-black/10 pb-2.5 text-sm font-medium"
                >
                  <span className="font-display text-lg text-[#009FE3]">
                    0{i + 1}
                  </span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#111111] p-8 space-y-5 text-white">
            <h2 className="font-display text-3xl text-white">
              TECHNOLOGY STACK
            </h2>
            <p className="text-sm text-[#AAAAAA]">
              Production tools and frameworks powering this capability:
            </p>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((t) => (
                <span
                  key={t}
                  className="border border-white/20 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      <section className="border-t border-black/10 bg-[#F4F4F4] py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-display text-4xl sm:text-5xl text-[#111111]">
              RECENT CASE STUDIES
            </h2>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#FF5C00]"
            >
              <span>View Portfolio</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedProjects.map((p) => (
              <Link
                key={p.id}
                href={`/portfolio/${p.slug}`}
                className="group bg-white border border-black/10 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#111111]">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF5C00]">
                    {p.category}
                  </span>
                  <h3 className="mt-1 font-display text-2xl text-[#111111]">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection settings={settings} services={allServices} />
    </div>
  );
}
