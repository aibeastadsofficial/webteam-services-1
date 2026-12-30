import type { Metadata } from "next";
import {
  getPageContent,
  getSiteSettings,
  listServices,
  listStats,
  listTeam,
} from "@/lib/db";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";
import { AboutSection } from "@/components/sections/AboutSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPageContent("about");
  return {
    title: page?.seoTitle || "About Us",
    description:
      page?.seoDescription ||
      "Learn about our Swiss editorial creative design and digital engineering studio.",
  };
}

const TECH_STACK = [
  {
    category: "Frontend & Motion",
    items: [
      "Next.js App Router",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "GSAP ScrollTrigger",
      "Framer Motion",
      "Lenis",
    ],
  },
  {
    category: "3D & Creative Coding",
    items: [
      "Three.js",
      "React Three Fiber",
      "GLSL Shaders",
      "Blender Pipelines",
      "WebGL Post-Processing",
    ],
  },
  {
    category: "Backend, Cloud & AI",
    items: [
      "Node.js",
      "PostgreSQL / Supabase",
      "SQLite Edge",
      "Gemini & OpenAI Agents",
      "RAG Vector Stores",
      "Stripe & Shopify Plus",
    ],
  },
];

export default function AboutPage() {
  const settings = getSiteSettings();
  const page = getPageContent("about");
  const stats = listStats();
  const team = listTeam();
  const services = listServices();

  const content = (page?.content || {}) as {
    mission?: string;
    vision?: string;
  };

  return (
    <div className="bg-white">
      {/* Editorial Hero */}
      <section className="border-b border-black/10 py-16 sm:py-24 swiss-grid-bg">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
            {page?.eyebrow || "02 / THE STUDIO"}
          </p>
          <SplitTextReveal
            text={
              page?.headline || "DESIGNED FOR IMPACT. ENGINEERED FOR SPEED."
            }
            as="h1"
            className="font-display text-6xl sm:text-7xl lg:text-8xl xl:text-[6.8rem] max-w-6xl text-[#111111]"
          />
          <p className="max-w-2xl text-lg leading-relaxed text-[#191919]/80">
            {page?.subheadline ||
              "We bridge Swiss editorial design rigor with full-stack software architecture."}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="bg-[#111111] p-8 sm:p-12 text-white space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
              Our Mission
            </span>
            <h2 className="font-display text-4xl sm:text-5xl">
              ELIMINATE GENERIC DIGITAL EXPERIENCES
            </h2>
            <p className="text-base leading-relaxed text-white/80">
              {content.mission ||
                "To replace forgettable web templates with bespoke, high-converting digital flagships and software systems that compound brand value."}
            </p>
          </div>

          <div className="bg-[#009FE3] p-8 sm:p-12 text-[#111111] space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-white">
              Our Vision &amp; Business Approach
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white">
              ARTISTRY ACCOUNTABLE TO METRICS
            </h2>
            <p className="text-base font-medium leading-relaxed text-[#111111]">
              {content.vision ||
                "We operate as an embedded senior product partner—shipping weekly live builds, optimizing Core Web Vitals, and aligning design directly to revenue."}
            </p>
          </div>
        </div>
      </section>

      {/* Studio & Team */}
      <AboutSection team={team} compact={false} />

      {/* Technology Expertise */}
      <section className="bg-white py-20 sm:py-28 border-t border-black/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
              TECHNOLOGY EXPERTISE
            </p>
            <h2 className="font-display text-5xl sm:text-6xl text-[#111111]">
              MODERN PRODUCTION STACK
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TECH_STACK.map((group, idx) => (
              <div
                key={group.category}
                className="border border-black/15 p-8 space-y-5 bg-[#F4F4F4]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-3xl text-[#111111]">
                    {group.category}
                  </h3>
                  <span className="text-xs font-extrabold text-[#FF5C00]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="bg-white border border-black/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#111111]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection stats={stats} />
      <ContactSection settings={settings} services={services} />
    </div>
  );
}
