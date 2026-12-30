"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { ServiceItem, SiteSettings } from "@/types/agency";
import { SplitTextReveal } from "@/components/ui/SplitTextReveal";

const BUDGET_RANGES = [
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000+",
];

export function ContactSection({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    company: "",
    service: services[0]?.title || "Website Design & Development",
    budget: BUDGET_RANGES[1],
    description: "",
    website: "", // Honeypot
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please review your enquiry details.");
        return;
      }
      setSubmitted(true);
      setForm({
        fullName: "",
        phone: "",
        email: "",
        company: "",
        service: services[0]?.title || "Website Design & Development",
        budget: BUDGET_RANGES[1],
        description: "",
        website: "",
      });
    } catch {
      setError("Network error while sending enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${settings.whatsappNumber.replace(
    /[^\d]/g,
    ""
  )}?text=${encodeURIComponent(
    `Hello ${settings.agencyName}, I would like to discuss a new digital project.`
  )}`;

  return (
    <section
      id="contact-section"
      className="bg-[#111111] text-white py-20 sm:py-28 relative overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Bold Orange & Black Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FF5C00] p-8 sm:p-10 text-[#111111]">
            <div className="space-y-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#111111]">
                07 / START A CONVERSATION
              </p>
              <SplitTextReveal
                text="LET'S BUILD SOMETHING EXTRAORDINARY."
                as="h2"
                className="font-display text-5xl sm:text-6xl xl:text-[4.25rem] leading-[0.9] text-[#111111]"
              />
              <p className="text-sm sm:text-base font-medium leading-relaxed text-[#111111]/85">
                Tell us about your product vision, timeline, and goals. A
                senior creative director and technical architect will respond
                within one business day.
              </p>
            </div>

            <div className="mt-10 space-y-5 border-t border-[#111111]/20 pt-8 text-sm">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-[#111111] px-5 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-[#111111]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-[#FF5C00]" />
                  <span>Chat on WhatsApp</span>
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="space-y-2.5 font-semibold">
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-center gap-3 hover:underline"
                >
                  <Mail className="h-4 w-4" />
                  <span>{settings.contactEmail}</span>
                </a>
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-3 hover:underline"
                >
                  <Phone className="h-4 w-4" />
                  <span>{settings.phone}</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>
                    {settings.officeAddress}, {settings.city},{" "}
                    {settings.country}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Functional Enquiry Form */}
          <div className="lg:col-span-7 bg-[#191919] border border-white/10 p-7 sm:p-10 lg:p-12">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[460px] flex-col items-start justify-center space-y-6"
              >
                <div className="flex h-16 w-16 items-center justify-center bg-[#FF5C00] text-white">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-4xl sm:text-5xl text-white">
                  ENQUIRY RECEIVED
                </h3>
                <p className="max-w-lg text-base leading-relaxed text-[#AAAAAA]">
                  Thank you for reaching out to {settings.agencyName}. Your
                  project brief has been logged in our studio pipeline and our
                  leadership team will follow up shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#FF5C00] hover:bg-[#FF5C00]"
                >
                  Send Another Enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, website: e.target.value }))
                  }
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#AAAAAA]">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, fullName: e.target.value }))
                      }
                      placeholder="Alex Rivera"
                      className="w-full border border-white/15 bg-[#111111] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#FF5C00] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#AAAAAA]">
                      Phone Number *
                    </span>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      placeholder="+1 (415) 555-0192"
                      className="w-full border border-white/15 bg-[#111111] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#FF5C00] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#AAAAAA]">
                      Email Address *
                    </span>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="alex@company.com"
                      className="w-full border border-white/15 bg-[#111111] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#FF5C00] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#AAAAAA]">
                      Company Name
                    </span>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, company: e.target.value }))
                      }
                      placeholder="Acme Labs"
                      className="w-full border border-white/15 bg-[#111111] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#FF5C00] focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#AAAAAA]">
                      Required Service *
                    </span>
                    <select
                      value={form.service}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, service: e.target.value }))
                      }
                      className="w-full border border-white/15 bg-[#111111] px-4 py-3.5 text-sm text-white focus:border-[#FF5C00] focus:outline-none"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#AAAAAA]">
                      Project Budget *
                    </span>
                    <select
                      value={form.budget}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, budget: e.target.value }))
                      }
                      className="w-full border border-white/15 bg-[#111111] px-4 py-3.5 text-sm text-white focus:border-[#FF5C00] focus:outline-none"
                    >
                      {BUDGET_RANGES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block space-y-2">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#AAAAAA]">
                    Project Description *
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={form.description}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, description: e.target.value }))
                    }
                    placeholder="Share your goals, target launch window, and any reference links..."
                    className="w-full border border-white/15 bg-[#111111] px-4 py-3.5 text-sm text-white placeholder:text-white/30 focus:border-[#FF5C00] focus:outline-none"
                  />
                </label>

                {error ? (
                  <p className="border-l-2 border-[#FF5C00] bg-[#FF5C00]/10 px-4 py-3 text-xs font-semibold text-[#FF5C00]">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-[#FF5C00] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-white hover:text-[#111111] disabled:opacity-50"
                >
                  <span>
                    {submitting ? "Sending Brief..." : "Submit Project Enquiry"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
