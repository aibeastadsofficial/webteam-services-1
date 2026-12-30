import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import {
  getProjectBySlug,
  getSiteSettings,
  listProjects,
  listServices,
} from "@/lib/db";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.shortDesc,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const allProjects = listProjects();
  const idx = allProjects.findIndex((p) => p.slug === slug);
  const nextProject =
    allProjects.length > 1
      ? allProjects[(idx + 1) % allProjects.length]
      : null;

  const settings = getSiteSettings();
  const services = listServices();

  return (
    <div className="bg-white">
      {/* Full-Screen Case Study Header */}
      <section className="bg-[#111111] text-white py-14 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#AAAAAA] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Projects</span>
            </Link>
            <span className="bg-[#FF5C00] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-white">
              {project.category} · {project.year}
            </span>
          </div>

          <SplitTextReveal
            text={project.title}
            as="h1"
            className="font-display text-6xl sm:text-8xl lg:text-[7rem] text-white"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <p className="lg:col-span-7 text-lg sm:text-xl leading-relaxed text-white/85">
              {project.shortDesc}
            </p>
            <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="border border-white/20 px-3 py-1.5 text-xs font-bold uppercase tracking-wider"
                >
                  {t}
                </span>
              ))}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#111111] hover:bg-[#FF5C00] hover:text-white"
                >
                  <span>Live Preview</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Primary Showcase Frame */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/15 bg-[#191919]">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      {project.metrics.length > 0 ? (
        <section className="bg-[#FF5C00] text-white py-12">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="border-l-2 border-white/40 pl-5 space-y-1"
              >
                <div className="font-display text-5xl sm:text-6xl text-white">
                  {m.value}
                </div>
                <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#111111]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Challenge / Solution / Outcome */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="border border-black/15 p-8 space-y-4 bg-[#F4F4F4]">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FF5C00]">
              01 / The Challenge
            </span>
            <h2 className="font-display text-3xl text-[#111111]">PROBLEM</h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#191919]/85">
              {project.challenge}
            </p>
          </div>

          <div className="border border-black/15 p-8 space-y-4 bg-white">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#009FE3]">
              02 / Architecture &amp; Design
            </span>
            <h2 className="font-display text-3xl text-[#111111]">SOLUTION</h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#191919]/85">
              {project.solution}
            </p>
          </div>

          <div className="bg-[#111111] p-8 space-y-4 text-white">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FF5C00]">
              03 / Business Result
            </span>
            <h2 className="font-display text-3xl text-white">OUTCOME</h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/85">
              {project.outcome}
            </p>
          </div>
        </div>
      </section>

      {/* Before & After Interactive Comparison */}
      {project.beforeImageUrl && project.afterImageUrl ? (
        <section className="border-t border-black/10 bg-[#F4F4F4] py-16 sm:py-24">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
                TRANSFORMATION BENCHMARK
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#111111]">
                BEFORE &amp; AFTER COMPARISON
              </h2>
            </div>
            <BeforeAfterSlider
              beforeUrl={project.beforeImageUrl}
              afterUrl={project.afterImageUrl}
              beforeLabel={project.beforeLabel}
              afterLabel={project.afterLabel}
              title={project.title}
            />
          </div>
        </section>
      ) : null}

      {/* Gallery Screens */}
      {project.galleryImages.length > 0 ? (
        <section className="py-16 sm:py-24 border-t border-black/10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
            <h2 className="font-display text-4xl sm:text-5xl text-[#111111]">
              INTERFACE &amp; SYSTEM FRAMES
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.galleryImages.map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  className="overflow-hidden border border-black/15 bg-[#111111]"
                >
                  <img
                    src={img}
                    alt={`${project.title} screen ${i + 1}`}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Next Case Study Banner */}
      {nextProject ? (
        <section className="border-t border-black/10 bg-[#009FE3] text-white py-14">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#111111]">
                NEXT CASE STUDY
              </p>
              <h3 className="font-display text-4xl sm:text-6xl text-white">
                {nextProject.title}
              </h3>
            </div>
            <Link
              href={`/portfolio/${nextProject.slug}`}
              className="inline-flex items-center gap-3 bg-[#111111] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#FF5C00]"
            >
              <span>Read Case Study</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      ) : null}

      <ContactSection settings={settings} services={services} />
    </div>
  );
}
