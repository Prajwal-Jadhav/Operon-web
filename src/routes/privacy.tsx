import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { pageHead } from "@/lib/product";
export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead(
      "Privacy Policy",
      "How the Operon showcase website handles enquiry information and product previews.",
    ),
  component: Privacy,
});
function Privacy() {
  return (
    <>
      <PageIntro
        label="WEBSITE INFORMATION"
        title="Privacy Policy"
        description="This notice covers the Operon product showcase website, operated by Prajwal. It does not describe a launched ERP service."
      />
      <section className="section page-content legal-content">
        <h2>Information you choose to share</h2>
        <p>
          When you submit an enquiry, we collect your name, email address, optional company name and
          the message you provide. Please do not include passwords, identity documents or other
          sensitive information.
        </p>
        <h2>How enquiry details are used</h2>
        <p>
          Enquiries are stored to enable the team to review and respond to your message. The website
          also requests an email notification to the project owner containing your enquiry details.
          Enquiries are not displayed publicly.
        </p>
        <h2>Product screenshots</h2>
        <p>
          Product previews are supplied screenshots, not an interactive ERP service. Personal and
          financial details have been masked for presentation. Any remaining sample indicators
          should not be interpreted as company performance.
        </p>
        <h2>Your privacy questions</h2>
        <p>
          For questions about your enquiry details, or to request access, correction or deletion,
          contact hello@operon.business. Requests will be reviewed by the team.
        </p>
        <h2>Changes to this notice</h2>
        <p>
          This notice may change as the product and website develop. This website policy is a draft
          for owner review before publication; it does not claim a compliance certification or set a
          fixed retention period.
        </p>
      </section>
    </>
  );
}
