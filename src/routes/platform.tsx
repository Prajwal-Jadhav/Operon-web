import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { ModuleGrid, DevelopmentStatus, FinalCTA } from "@/components/site";
import { pageHead } from "@/lib/product";
export const Route = createFileRoute("/platform")({
  head: () =>
    pageHead(
      "The Platform",
      "Explore eight connected business modules in the Operon platform vision.",
    ),
  component: Platform,
});
function Platform() {
  return (
    <>
      <PageIntro
        label="ONE PLATFORM. EVERY TEAM."
        title="Your business, working together."
        description="Eight connected modules. One shared foundation. Explore the workspaces and capabilities taking shape inside Operon."
      />
      <section className="section page-content">
        <ModuleGrid detailed />
        <p className="preview-disclaimer">
          Feature lists describe module scope. Development labels are editorial preview
          classifications, not a functional certification.
        </p>
      </section>
      <DevelopmentStatus />
      <FinalCTA />
    </>
  );
}
