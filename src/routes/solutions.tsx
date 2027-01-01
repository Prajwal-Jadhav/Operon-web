import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { RoleSection, FinalCTA } from "@/components/site";
import { pageHead } from "@/lib/product";
export const Route = createFileRoute("/solutions")({
  head: () =>
    pageHead(
      "Solutions for Every Role",
      "Explore the role-based workspace vision for business owners, managers and teams.",
    ),
  component: Solutions,
});
function Solutions() {
  return (
    <>
      <PageIntro
        label="DIFFERENT ROLES. SHARED CONTEXT."
        title="A workspace for the way you work."
        description="From business owners to everyday contributors, Operon is being designed to bring the right information into focus for each role."
      />
      <RoleSection full />
      <FinalCTA />
    </>
  );
}
