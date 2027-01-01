import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { PageIntro } from "@/components/page-intro";
import { Gallery, FinalCTA } from "@/components/site";
import { pageHead, screens } from "@/lib/product";
export const Route = createFileRoute("/product-tour")({
  validateSearch: (s: Record<string, unknown>): { module?: string } =>
    typeof s["module"] === "string" ? { module: s["module"] } : {},
  head: () =>
    pageHead(
      "Product Tour",
      "Explore all 21 actual Operon screenshots across projects, sales, finance, HR and more.",
    ),
  component: Tour,
});
function Tour() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/product-tour" });
  const module = screens.some((s) => s.group === search.module)
    ? search.module!
    : "Executive Dashboard";
  return (
    <>
      <PageIntro
        label="21 REAL SCREENS. ONE CONNECTED VISION."
        title="Explore the Operon experience."
        description="Browse the actual product interface. Choose a module, move between its screenshots and take a closer look. Screenshots document an evolving product, not a live ERP application."
      />
      <section className="section page-content">
        <Gallery
          module={module}
          onModule={(module) => void navigate({ to: ".", search: { module }, resetScroll: false })}
        />
      </section>
      <FinalCTA />
    </>
  );
}
