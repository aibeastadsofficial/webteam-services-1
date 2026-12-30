"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@/types/agency";

export function Footer({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const socials = [
    { label: "Instagram", href: settings.socialLinks.instagram },
    { label: "Dribbble", href: settings.socialLinks.dribbble },
    { label: "Behance", href: settings.socialLinks.behance },
    { label: "LinkedIn", href: settings.socialLinks.linkedin },
    { label: "X / Twitter", href: settings.socialLinks.x },
    { label: "GitHub", href: settings.socialLinks.github },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="bg-[#111111] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="font-display text-4xl sm:text-5xl tracking-tight text-white">
                {settings.agencyName}
              </span>
              <span className="h-3.5 w-3.5 bg-[#FF5C00]" />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-[#AAAAAA]">
              {settings.tagline}. {settings.heroIntro}
            </p>
            <div className="pt-2 space-y-1 text-sm text-[#AAAAAA]">
              <p className="text-white font-semibold">
                {settings.officeAddress}
              </p>
              <p>
                {settings.city}, {settings.country}
              </p>
              <p className="pt-2">
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="text-[#FF5C00] hover:underline"
                >
                  {settings.contactEmail}
                </a>{" "}
                ·{" "}
                <a href={`tel:${settings.phone}`} className="hover:text-white">
                  {settings.phone}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#AAAAAA]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Services", "/services"],
                ["Portfolio", "/portfolio"],
                ["Our Process", "/process"],
                ["Contact Us", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/80 transition-colors hover:text-[#FF5C00]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#AAAAAA]">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                [
                  "Website Design & Development",
                  "/services/website-design-development",
                ],
                ["Mobile App Development", "/services/mobile-app-development"],
                ["UI/UX Design", "/services/ui-ux-design"],
                ["Software Development", "/services/software-development"],
                ["E-commerce Development", "/services/ecommerce-development"],
                ["AI Automation Solutions", "/services/ai-automation-solutions"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/80 transition-colors hover:text-[#FF5C00]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#AAAAAA]">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white/80 transition-colors hover:text-[#FF5C00]"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-[#AAAAAA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.agencyName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin" className="text-[#FF5C00] hover:underline">
              Admin Console
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
