import type { Metadata } from "next";
import Link from "next/link";
import { Clause, LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: "How cancellations, refunds and code handover work for TORQIEVO projects and maintenance plans.",
  alternates: { canonical: "/refund-policy" },
};

export default function Refund() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      intro="We want every project to end well, even when plans change. This policy explains how cancellations, refunds and the handover of completed work are handled."
    >
      <div className="rounded-3xl border border-bright/30 bg-royal/10 p-5 text-mist">
        <p className="font-semibold text-white">In short</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>Project payments (the advance and every later milestone payment) are non-refundable once work has started.</li>
          <li>If you cancel, we deliver all work completed up to the cancellation date.</li>
          <li>Maintenance payments are refundable if you cancel within 15 days of paying. After 15 days, they are non-refundable.</li>
          <li>Cancellations are requested through the <Link href="/cancel-project" className="text-bright underline underline-offset-2">Project Cancellation Form</Link>.</li>
        </ul>
      </div>

      <Clause n={1} title="Project payments are non-refundable once work starts">
        <p>
          Your first (advance) payment reserves our team and starts the work. Once we receive it and work has started, the advance is non-refundable. The same applies to the second payment and every later milestone payment: once paid and work on that stage has started, it is non-refundable.
        </p>
        <p>This applies whatever the reason for cancelling and whatever stage the project has reached.</p>
      </Clause>

      <Clause n={2} title="If you cancel before work starts">
        <p>
          If you ask to cancel after paying the advance but before any work has started, we will review your request. Any refund in this case is at our discretion and as set out in your Agreement.
        </p>
      </Clause>

      <Clause n={3} title="What you receive when a project is cancelled">
        <p>
          Although payments are not refunded, we hand over the work completed up to the cancellation date. This can include source code, designs and documents, as applicable to your project.
        </p>
        <p>Delivery is by a method we agree together, such as:</p>
        <ul>
          <li>a Git repository (for example GitHub, GitLab or Bitbucket) shared with your account;</li>
          <li>a pen drive, collected in person or sent by courier;</li>
          <li>a document export (ZIP, PDF or DOCX) sent by email or a drive link;</li>
          <li>another method agreed in writing.</li>
        </ul>
        <p>Please note:</p>
        <ul>
          <li>Work is handed over as it stands on the cancellation date, which may be unfinished. It does not include further development, deployment, testing, bug fixes or support.</li>
          <li>Any payment already due under your Agreement for completed milestones must be settled before handover.</li>
          <li>TORQIEVO&apos;s pre-existing tools and third-party components remain subject to their own terms and licences.</li>
          <li>The handover is recorded in writing, and you confirm receipt.</li>
        </ul>
      </Clause>

      <Clause n={4} title="Maintenance subscriptions">
        <ul>
          <li>If you cancel within 15 days of a maintenance payment, that payment is refunded.</li>
          <li>After 15 days from the payment date, that payment is non-refundable, and your plan continues until the end of the paid period.</li>
          <li>You can stop a maintenance plan at any time before the next billing cycle, so you are not charged again.</li>
        </ul>
      </Clause>

      <Clause n={5} title="Third-party costs">
        <p>
          Hosting, domain, payment gateway, app store, analytics and other third-party charges are paid directly by you to those providers and are not refundable by TORQIEVO. Their own refund policies apply.
        </p>
      </Clause>

      <Clause n={6} title="How to cancel">
        <ul>
          <li>Fill in the <Link href="/cancel-project" className="text-bright underline underline-offset-2">Project Cancellation Form</Link> with your project details, your preferred code delivery method and a preferred handover date.</li>
          <li>We review the request and contact you to confirm the details.</li>
          <li>Once the cancellation is approved in writing, we agree the delivery method and date, and prepare the handover.</li>
          <li>We deliver the completed work and close the project after you confirm receipt.</li>
        </ul>
        <p>You can also email or call us, but the form keeps everything in one place and speeds up the process.</p>
      </Clause>

      <Clause n={7} title="Eligible refunds">
        <p>Where a refund applies (for example, a maintenance cancellation within 15 days), it is paid to the original payment method within the time stated in our written confirmation.</p>
      </Clause>

      <Clause n={8} title="Your Agreement">
        <p>If your signed Agreement says something different from this policy, the Agreement applies.</p>
      </Clause>
    </LegalPage>
  );
}
