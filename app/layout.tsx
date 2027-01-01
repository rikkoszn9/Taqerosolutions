import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Funnel_Display, Funnel_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { AskButton } from "@/components/AskButton";
import { Assistant } from "@/components/Assistant";
import { Dock } from "@/components/Dock";
import { Orb } from "@/components/Orb";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel-display" });
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-funnel-sans" });
const bella = Cormorant_Garamond({ subsets: ["latin"], weight: "600", variable: "--font-bella" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Taqero Solutions | AI Automation & Custom AI Chatbots",
    template: "%s | Taqero Solutions",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "Automate Smarter. Grow Faster.",
    description: site.description,
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${bella.variable}`}
    >
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-lg bg-white px-4 py-3 font-medium text-black focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Dock />
        <AskButton className="press glass fixed bottom-6 right-6 z-40 hidden min-h-14 items-center gap-3 rounded-full pl-2.5 pr-6 font-medium hover:border-sky lg:flex">
          <Orb className="size-9" />
          Ask our AI
        </AskButton>
        <Assistant />
      </body>
    </html>
  );
}
