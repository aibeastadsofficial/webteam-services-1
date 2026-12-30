import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing use of our website and creative digital agency engagements.",
};

export default function TermsPage() {
  const settings = getSiteSettings();

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <div className="border-b border-black/10 pb-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
            LEGAL &amp; COMPLIANCE
          </p>
          <h1 className="font-display text-5xl sm:text-7xl text-[#111111]">
            TERMS &amp; CONDITIONS
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#AAAAAA]">
            Last Updated: {new Date().getFullYear()} · {settings.agencyName}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#191919]">
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#111111]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the {settings.agencyName} website, you agree
              to comply with these Terms &amp; Conditions and all applicable
              laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#111111]">
              2. Intellectual Property
            </h2>
            <p>
              All design systems, 3D visuals, copy, code, and brand marks
              displayed on this site are owned by {settings.agencyName} or our
              respective clients and may not be reproduced without written
              permission.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#111111]">
              3. Project Scopes &amp; Estimates
            </h2>
            <p>
              Pricing and timelines listed on service pages represent baseline
              estimates. Final deliverables, payment milestones, and IP
              transfer terms are governed by signed Master Services Agreements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#111111]">
              4. Governing Contact
            </h2>
            <p>
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${settings.contactEmail}`}
                className="text-[#FF5C00] underline"
              >
                {settings.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
