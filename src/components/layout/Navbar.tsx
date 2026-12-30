"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { SiteSettings } from "@/types/agency";
import { MagneticButton } from "@/components/ui/MagneticButton";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Hide site chrome inside the admin workspace if desired, or keep clean
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md border-b border-black/10 py-3"
            : "bg-white/80 backdrop-blur-sm border-b border-transparent py-4 md:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Company Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2 focus:outline-none"
          >
            <span className="font-display text-xl sm:text-2xl tracking-tight text-[#111111] whitespace-nowrap">
              {settings.agencyName}
            </span>
            <span className="inline-block h-2.5 w-2.5 bg-[#FF5C00] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-45" />
          </Link>

          {/* Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "text-[#FF5C00]"
                      : "text-[#111111] hover:text-[#FF5C00]"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#FF5C00]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <MagneticButton
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 bg-[#FF5C00] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#111111]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center border border-[#111111] bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Hamburger Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#111111] px-6 pb-8 pt-24 text-white lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group flex items-baseline justify-between border-b border-white/10 py-3 font-display text-5xl tracking-tight ${
                        active ? "text-[#FF5C00]" : "text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-xs tracking-widest text-[#AAAAAA]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="mt-8 space-y-5">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between bg-[#FF5C00] px-6 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white"
              >
                <span>Let&apos;s Talk — Start a Project</span>
                <ArrowUpRight className="h-5 w-5" />
              </Link>

              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#AAAAAA]">
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-white"
                >
                  {settings.contactEmail}
                </a>
                <a href={`tel:${settings.phone}`} className="hover:text-white">
                  {settings.phone}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
