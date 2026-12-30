import {
  getSiteSettings,
  listProjects,
  listServices,
  listStats,
  listTeam,
  listTestimonials,
} from "@/lib/db";
import { AgencyJsonLd } from "@/components/seo/AgencyJsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSiteSettings();
  const stats = listStats();
  const services = listServices();
  const projects = listProjects();
  const testimonials = listTestimonials();
  const team = listTeam();

  return (
    <>
      <AgencyJsonLd settings={settings} />
      <HeroSection settings={settings} />
      <StatsSection stats={stats} />
      <ServicesSection services={services} />
      <ProjectsSection projects={projects} />
      <ProcessSection compact />
      <TestimonialsSection testimonials={testimonials} />
      <AboutSection team={team} compact />
      <ContactSection settings={settings} services={services} />
    </>
  );
}
