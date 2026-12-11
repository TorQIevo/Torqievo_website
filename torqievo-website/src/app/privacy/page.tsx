import type { Metadata } from "next";
import { Clause, LegalPage } from "@/components/LegalPage";
import { founders, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How TORQIEVO collects, uses and protects the personal data you share through our website, forms and projects, and the choices you have.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Your privacy matters to us. This policy explains what personal data TORQIEVO collects, why we collect it, and the choices you have."
    >
      <Clause n={1} title="Information we collect">
        <ul>
          <li><strong className="text-mist">Information you give us:</strong> name, business name, email, phone number, billing details and project content, including what you send through the enquiry, callback, Get started (plan request) and project cancellation forms on this website.</li>
          <li><strong className="text-mist">Usage information:</strong> device, browser, IP address, pages visited and interactions with our Services.</li>
          <li><strong className="text-mist">Client end-customer data:</strong> information from end customers of client websites, online stores and apps, processed on behalf of our clients.</li>
        </ul>
      </Clause>
      <Clause n={2} title="How we use information">
        <ul>
          <li>To respond to your enquiry, callback, quotation or cancellation request, and to deliver project handovers.</li>
          <li>To provide, maintain and improve the Services.</li>
          <li>To communicate with you about projects, support, invoices and updates.</li>
          <li>To keep the Services secure and prevent fraud.</li>
          <li>To meet legal obligations.</li>
        </ul>
      </Clause>
      <Clause n={3} title="Legal basis and consent">
        <p>
          We process personal data in line with the Digital Personal Data Protection Act, 2023 and other applicable Indian laws, based on your consent or other lawful grounds. You may withdraw consent at any time.
        </p>
      </Clause>
      <Clause n={4} title="Where your data is stored">
        <p>
          Enquiries, callback requests, plan requests and cancellation requests sent through this website are stored securely in our private Google Workspace (Google Sheets), accessible only to the TORQIEVO team. This website is hosted on Vercel.
        </p>
      </Clause>
      <Clause n={5} title="Sharing">
        <p>
          We do not sell personal data. We share it only with trusted service providers (such as hosting, email and payment processors) under confidentiality obligations, or where required by law.
        </p>
      </Clause>
      <Clause n={6} title="Data on behalf of clients">
        <p>
          When we build or host a web application or profile for a business, that business is responsible for the personal data of its end customers, and we process it only on their instructions.
        </p>
      </Clause>
      <Clause n={7} title="Security and retention">
        <p>
          We use reasonable technical and organisational safeguards, and we keep data only as long as needed for the purposes above or as required by law.
        </p>
      </Clause>
      <Clause n={8} title="Your rights">
        <p>
          You may request access to, correction of or erasure of your personal data, and you may raise a grievance, by writing to{" "}
          <a href={`mailto:${site.email}`} className="text-bright underline underline-offset-2">{site.email}</a>. Grievance Officer: {founders[0].name}, {founders[0].role}.
        </p>
      </Clause>
      <Clause n={9} title="Cookies">
        <p>
          We use only essential browser storage on this website (for example, to remember that you have already seen the intro animation). If we enable analytics, it will use cookies that you can control through your browser settings.
        </p>
      </Clause>
    </LegalPage>
  );
}
