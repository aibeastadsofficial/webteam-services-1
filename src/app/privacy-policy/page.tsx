import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How we collect, protect, and process client and visitor data.",
};

export default function PrivacyPolicyPage() {
  const settings = getSiteSettings();

  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <div className="border-b border-black/10 pb-8 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF5C00]">
            LEGAL &amp; COMPLIANCE
          </p>
          <h1 className="font-display text-5xl sm:text-7xl text-[#111111]">
            PRIVACY POLICY
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#AAAAAA]">
            Last Updated: {new Date().getFullYear()} · {settings.agencyName}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#191919]">
          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#111111]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project enquiry through our website, we collect
              your full name, email address, phone number, company name, project
              scope, budget preference, and project description solely to
              respond to your request and prepare a proposal.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#111111]">
              2. How We Use Information
            </h2>
            <p>
              Enquiry details are used strictly for client communication,
              scoping, and service delivery. We never sell, rent, or trade your
              contact information with third-party data brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#111111]">
              3. Cookies &amp; Session Storage
            </h2>
            <p>
              We use essential HTTP-only authentication cookies for authorized
              administrators and lightweight browser storage to remember intro
              animation preferences.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-2xl text-[#111111]">
              4. Data Rights &amp; Contact
            </h2>
            <p>
              You may request access, correction, or deletion of your enquiry
              data at any time by emailing{" "}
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
