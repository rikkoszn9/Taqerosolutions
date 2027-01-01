import type { Metadata } from "next";
import { ContactLine, LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms that apply when you use the Taqero Solutions website.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms and Conditions">
      <p>
        These terms apply to your use of this website. Work we carry out for clients is covered by a
        separate written agreement.
      </p>
      <h2>Using this website</h2>
      <p>
        You may browse this website and contact us through it for lawful purposes. Please don’t try
        to disrupt it, gain unauthorised access to it or send automated or misleading submissions.
      </p>
      <h2>Information on this website</h2>
      <p>
        We describe our services in general terms and take care to keep the content accurate. It is
        not a binding offer, and the workflows and conversations shown are illustrative examples.
        What we deliver, when and at what price is set out in the agreement for each project.
      </p>
      <h2>Enquiries</h2>
      <p>
        Sending an enquiry does not create a contract or oblige either of us to go ahead. Please
        don’t include passwords or confidential customer data in the form.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The content, design and branding of this website belong to Taqero Solutions or its
        licensors. You may not reuse them commercially without written permission.
      </p>
      <h2>Liability</h2>
      <p>
        We provide this website as it is and can’t promise it will always be available or free of
        errors. To the extent the law allows, we are not liable for losses arising from use of the
        website. Nothing in these terms limits liability that cannot be limited by law.
      </p>
      {site.legal.governingLaw && (
        <>
          <h2>Governing law</h2>
          <p>{site.legal.governingLaw}</p>
        </>
      )}
      <h2>Contact</h2>
      <p>
        Questions about these terms can be sent through <ContactLine />.
      </p>
    </LegalPage>
  );
}
