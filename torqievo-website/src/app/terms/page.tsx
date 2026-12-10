import type { Metadata } from "next";
import Link from "next/link";
import { Clause, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern TORQIEVO's websites, e-commerce stores, web applications, mobile apps, custom software and services.",
  alternates: { canonical: "/terms" },
};

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-bright underline underline-offset-2">{children}</Link>
);

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={`These Terms of Service ("Terms") govern your use of this website and the e-commerce websites, web applications, mobile applications, business web profiles, custom software, maintenance and related services (together, the "Services") provided by TORQIEVO ("TORQIEVO", "we", "us" or "our"), based in Palakkad, Kerala 678612, India. By using this website or the Services you agree to these Terms.`}
    >
      <Clause n={1} title="Eligibility and accounts">
        <ul>
          <li>You must be at least 18 years old, or the age of majority where you live, to use the Services.</li>
          <li>You are responsible for keeping your login credentials confidential and for all activity under your account.</li>
          <li>You must give accurate information and keep it up to date.</li>
        </ul>
      </Clause>

      <Clause n={2} title="Our services">
        <p>
          We design, build, host and maintain e-commerce websites, web applications, mobile apps, business web profiles and custom software for businesses of all kinds. The exact scope, deliverables, schedule, fees and payment terms for each client project are set out in a separate written quotation and agreement (the &quot;Agreement&quot;). If the Agreement and these Terms differ, the Agreement prevails.
        </p>
      </Clause>

      <Clause n={3} title="Quotations and pricing">
        <ul>
          <li>We do not publish prices on this website. Package descriptions on this website are general information, not an offer or a price commitment.</li>
          <li>Your price is given only in a written quotation prepared for your requirements. A quotation is valid for the period stated on it.</li>
          <li>Work starts only after you accept the quotation, sign the Agreement and make the first (advance) payment.</li>
        </ul>
      </Clause>

      <Clause n={4} title="Payments and taxes">
        <ul>
          <li>Projects are paid in stages (an advance followed by milestone payments). The amounts, schedule and due dates are stated in your Agreement and invoices.</li>
          <li>Applicable taxes (such as GST) are charged at the rates in force on the invoice date, as required by law, and are shown on your quotation and invoice. We do not state tax rates on this website because they can change.</li>
          <li>Payments can be made by UPI, bank transfer or cheque. We issue an invoice and a receipt for every payment.</li>
          <li>If a payment is overdue, we may pause work, delivery or hosted services after giving you notice. The project schedule is extended by the period of the pause.</li>
        </ul>
      </Clause>

      <Clause n={5} title="Timelines">
        <p>
          Every project&apos;s timeline depends on its business requirements, the features chosen, and how quickly content, approvals, payments and third-party accounts are provided. We share an estimated schedule in the proposal. Estimates are not guarantees, and delays caused by late content, approvals, payments, change requests or third parties extend the schedule accordingly.
        </p>
      </Clause>

      <Clause n={6} title="Third-party costs and services">
        <p>The following are not included in our quotation or final project amount, and are paid by you directly to the provider:</p>
        <ul>
          <li>hosting and server charges;</li>
          <li>domain name registration and renewal;</li>
          <li>payment gateway fees and transaction charges;</li>
          <li>Google Play and Apple App Store developer account fees;</li>
          <li>analytics tools, email, SMS and WhatsApp service charges, maps or other APIs, paid plugins, themes, fonts and software licences;</li>
          <li>any other third-party product or service needed to run your website or app.</li>
        </ul>
        <p>
          These providers set their own prices and terms, which may change at any time. We may help you set up these accounts, ideally in your own name. We are not responsible for third-party outages, price changes, account suspensions or approval decisions (for example, an app store review).
        </p>
      </Clause>

      <Clause n={7} title="Your responsibilities">
        <ul>
          <li>Provide content, product details, photos, approvals and access on time, and make sure you have the rights to use them.</li>
          <li>For online stores: you are responsible for your products, pricing, stock, delivery, returns, customer service, tax registration and compliance with consumer-protection, e-commerce and other laws that apply to your business.</li>
          <li>Review and test each delivery and tell us about any issue within the period stated in your Agreement.</li>
        </ul>
      </Clause>

      <Clause n={8} title="Changes to scope">
        <p>
          Any new feature or change outside the agreed scope is handled through a written Change Request. It is quoted separately and starts only after you approve it in writing.
        </p>
      </Clause>

      <Clause n={9} title="Code, intellectual property and handover">
        <ul>
          <li>All rights in the TORQIEVO name, logo, internal tools, frameworks, templates and pre-existing code remain with TORQIEVO.</li>
          <li>You keep ownership of your content, data, brand and product information. You grant us a licence to use them only to deliver the Services.</li>
          <li>After launch, we can continue to host, maintain and support your product through our maintenance plans.</li>
          <li>If you want the complete codebase of the custom work made for you, we hand it over on request under a separate written Code Handover Agreement, once all payments due are cleared. That agreement sets out what is transferred, the delivery method, any licence for TORQIEVO&apos;s pre-existing components, and any handover charges.</li>
          <li>Third-party components remain subject to their own licences.</li>
        </ul>
      </Clause>

      <Clause n={10} title="Bug fixes, maintenance and support">
        <ul>
          <li>Defects in work we delivered are fixed free during the bug-fix period stated in your Agreement.</li>
          <li>After that, updates, backups, monitoring and support are provided under a maintenance plan. Support time, response times and fees are stated in your maintenance agreement.</li>
          <li>New features are not part of maintenance and are quoted separately.</li>
        </ul>
      </Clause>

      <Clause n={11} title="Cancellation and refunds">
        <p>
          Project payments are non-refundable once work has started. If a project is cancelled, we deliver the work completed up to the cancellation date. Maintenance payments are refundable only if cancelled within 15 days of the payment. Full details are in our <A href="/refund-policy">Refund &amp; Cancellation Policy</A>, and cancellations are requested through the <A href="/cancel-project">Project Cancellation Form</A>.
        </p>
      </Clause>

      <Clause n={12} title="No guarantee of business results">
        <ul>
          <li>We build tools to help your business sell and operate online. Business results depend on many factors outside our control, including your products, pricing, marketing, competition and market conditions.</li>
          <li>We do not guarantee any specific revenue, profit, sales, orders, leads, traffic, search ranking or growth, whether as an amount or a percentage.</li>
          <li>Demos, animations, examples, case stories and sample numbers on this website are illustrations only and are not promises of results.</li>
        </ul>
      </Clause>

      <Clause n={13} title="Acceptable use">
        <p>You agree not to:</p>
        <ul>
          <li>use the Services for any unlawful, fraudulent or harmful purpose, or to sell prohibited goods;</li>
          <li>upload malware or attempt to gain unauthorised access to our systems or other users&apos; data;</li>
          <li>infringe the intellectual property or privacy rights of others;</li>
          <li>resell or sublicense the Services without our written permission.</li>
        </ul>
      </Clause>

      <Clause n={14} title="Disclaimers">
        <p>
          Apart from what is expressly agreed in your Agreement, the Services are provided on an &quot;as is&quot; and &quot;as available&quot; basis. To the extent permitted by law, we disclaim all implied warranties, including merchantability, fitness for a particular purpose and non-infringement.
        </p>
      </Clause>

      <Clause n={15} title="Limitation of liability">
        <p>
          To the maximum extent permitted by law, TORQIEVO&apos;s total liability arising from or relating to the Services is limited to the fees you actually paid us for the specific service that gave rise to the claim. We are not liable for indirect, incidental, special or consequential losses, including loss of profits, revenue, business, goodwill or data.
        </p>
      </Clause>

      <Clause n={16} title="Suspension and termination">
        <p>
          We may suspend or end the Services if you materially breach these Terms or your Agreement. Sections that by their nature should survive termination will survive.
        </p>
      </Clause>

      <Clause n={17} title="Governing law and jurisdiction">
        <p>
          These Terms are governed by the laws of India. The courts at Palakkad, Kerala have exclusive jurisdiction, subject to any arbitration clause in your Agreement.
        </p>
      </Clause>

      <Clause n={18} title="Changes">
        <p>
          We may update these Terms from time to time. We will post the revised version with a new &quot;Last updated&quot; date. Continued use of the website or Services means you accept the changes. Signed Agreements are changed only in writing.
        </p>
      </Clause>
    </LegalPage>
  );
}
