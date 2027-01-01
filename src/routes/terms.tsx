import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { pageHead } from "@/lib/product";
export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead(
      "Terms & Conditions",
      "Terms for exploring the Operon product showcase and its development previews.",
    ),
  component: Terms,
});
function Terms() {
  return (
    <>
      <PageIntro
        label="WEBSITE INFORMATION"
        title="Terms & Conditions"
        description="These terms apply to your use of the Operon product showcase website operated by Prajwal."
      />
      <section className="section page-content legal-content">
        <h2>A showcase, not a live ERP service</h2>
        <p>
          Operon is under development. This website provides product information and screenshot
          previews. It does not offer registration, subscriptions, pricing, commercial ERP access or
          an availability guarantee.
        </p>
        <h2>Development and preview information</h2>
        <p>
          Feature descriptions communicate intended module scope. “Available in Preview” identifies
          interfaces shown in supplied screenshots, not a certification of fully working features.
          Interfaces and planned capabilities may change.
        </p>
        <h2>Appropriate website use</h2>
        <p>
          Use the website and contact form for genuine questions and business enquiries. Do not
          submit unlawful, abusive or malicious content, attempt unauthorized access, or interfere
          with the website.
        </p>
        <h2>Product content</h2>
        <p>
          The OPERON name, product presentation and supplied interface imagery are presented as part
          of Prajwal’s product showcase. Contact the team before reusing product materials outside
          this website.
        </p>
        <h2>Enquiries and contact</h2>
        <p>
          Submitting an enquiry does not create a contract, reservation, subscription or commitment
          to a product launch date. For questions, contact hello@operon.business.
        </p>
        <h2>Owner review</h2>
        <p>
          These website terms are a draft for owner review before publication. They do not set a
          governing jurisdiction, commercial warranty or service agreement.
        </p>
      </section>
    </>
  );
}
