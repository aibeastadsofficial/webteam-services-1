import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/db";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { CinematicLoader } from "@/components/ui/CinematicLoader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/ui/PageTransition";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.seoTitle,
      template: `%s | ${settings.agencyName}`,
    },
    description: settings.seoDescription,
    openGraph: {
      title: settings.seoTitle,
      description: settings.seoDescription,
      type: "website",
      siteName: settings.agencyName,
      images: [settings.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seoTitle,
      description: settings.seoDescription,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();

  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white text-[#111111] antialiased selection:bg-[#FF5C00] selection:text-white">
        <SmoothScrollProvider>
          <CinematicLoader agencyName={settings.agencyName} />
          <CustomCursor />
          <Navbar settings={settings} />
          <PageTransition>
            <main className="min-h-screen">{children}</main>
          </PageTransition>
          <Footer settings={settings} />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
