import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { ModuleGrid, Principles, SectionHeading, FinalCTA } from "@/components/site";
import { pageHead } from "@/lib/product";
export const Route = createFileRoute("/features")({
  head: () =>
    pageHead(
      "Features",
      "Discover the interfaces and developing capabilities behind Operon’s connected business platform.",
    ),
  component: Features,
});
function Features() {
  return (
    <>
      <PageIntro
        label="PURPOSEFUL CAPABILITIES"
        title="Less switching. More doing."
        description="Explore the intended capabilities of every module, supported by real interface previews. Not every capability is fully functional or commercially available."
      />
      <section className="section page-content">
        <ModuleGrid detailed />
      </section>
      <section className="section">
        <SectionHeading label="BUILT WITH INTENTION" title="A connected way to work." />
        <Principles />
      </section>
      <FinalCTA />
    </>
  );
}
