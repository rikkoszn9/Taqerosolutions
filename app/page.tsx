import type { Metadata } from "next";
import { About } from "@/components/About";
import { Enquiry } from "@/components/Enquiry";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { Value } from "@/components/Value";
import { Why } from "@/components/Why";
import { Work } from "@/components/Work";
import { faqs, services } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.url,
      description: site.description,
      makesOffer: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.text },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Value />
      <Services />
      <Work />
      <Process />
      <Why />
      <About />
      <Enquiry />
      <Faq />
    </>
  );
}
