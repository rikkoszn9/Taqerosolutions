import type { Metadata } from "next";
import { ContactLine, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Taqero Solutions handles the information you share through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains what personal information Taqero Solutions collects through this
        website, why we collect it and what your choices are.
      </p>
      <h2>What we collect</h2>
      <p>
        When you send an enquiry we receive what you enter in the form: your name, business name,
        email address, the service you are interested in and your message, plus your website, budget
        and any additional information if you choose to give them.
      </p>
      <p>
        Our hosting provider may also process technical data such as your IP address and browser
        type to deliver the site and keep it secure. This website does not set advertising or
        analytics cookies.
      </p>
      <h2 id="assistant">The AI assistant</h2>
      <p>
        When you chat with our AI assistant, your messages are sent to our hosting provider,
        Cloudflare, where an AI model writes the answer. If you mention a website, our server reads
        its public page to give you a better answer. We do not save the conversation, and it
        disappears when you close or reload this page. Cloudflare states that it does not use this content to
        train AI models. Your IP address is used briefly to limit how many messages can be sent.
        You are talking to software, its answers can be wrong, and nothing is sent to us until you
        send the enquiry form yourself. Please do not enter sensitive information.
      </p>
      <h2>How we use it</h2>
      <p>
        We use your details to read and answer your enquiry, and to prepare a proposal if you ask
        for one. Where data protection law requires a legal basis, we rely on taking steps at your
        request before entering a contract, and on our legitimate interest in replying to people who
        contact us. We do not sell your information.
      </p>
      <h2>Who receives it</h2>
      <p>
        We share information only with the service providers that help us run this website and
        receive enquiries, such as hosting and email delivery. Some of them may process data outside
        your country. Where they do, we rely on the safeguards the law requires.
      </p>
      <h2>How long we keep it</h2>
      <p>
        We keep enquiries for as long as we need them to deal with your request and to meet legal
        obligations, then delete them.
      </p>
      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may ask for a copy of your information, have it corrected
        or deleted, object to how we use it, or complain to your data protection authority. To make
        a request, contact us through <ContactLine />.
      </p>
      <h2>Changes</h2>
      <p>
        If this policy changes, we will publish the new version here and update the date at the top.
      </p>
    </LegalPage>
  );
}
