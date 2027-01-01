import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, CirclePlay } from "lucide-react";
import {
  BrowserFrame,
  SectionHeading,
  ModuleGrid,
  Gallery,
  RoleSection,
  DevelopmentStatus,
  FinalCTA,
  Principles,
} from "@/components/site";
import { pageHead } from "@/lib/product";
export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { module?: string } =>
    typeof s["module"] === "string" ? { module: s["module"] } : {},
  head: () =>
    pageHead(
      "Your Entire Business. One Connected Platform.",
      "Discover OPERON, the all-in-one business management platform under development by Prajwal. Explore real product screens for projects, people, sales and finance.",
    ),
  component: Home,
});
function Home() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-content">
          <span className="hero-badge">
            <span /> ALL-IN-ONE BUSINESS MANAGEMENT PLATFORM
          </span>
          <h1>
            Your entire business.
            <br />
            One <span className="highlight">connected</span> platform.
          </h1>
          <p>
            Projects. People. Sales. Finance. Operations.
            <br />
            Bring it all together in one unified workspace.
          </p>
          <div className="button-row">
            <Link to="/platform" className="button button-dark">
              Explore the Platform <ArrowUpRight size={17} />
            </Link>
            <Link to="/product-tour" className="button button-cream">
              <CirclePlay size={17} /> Take a Product Tour
            </Link>
          </div>
          <div className="hero-notes">
            <span>
              <Check size={14} /> One workspace for every team
            </span>
            <span>
              <i /> Currently in development
            </span>
          </div>
        </div>
        <div className="hero-product">
          <div className="preview-label">
            <span>
              <img
                className="preview-brand-icon"
                src="/operon-icon-transparent.png"
                alt=""
                aria-hidden="true"
              />
              YOUR BUSINESS, IN FOCUS
            </span>
            <span>
              <i /> ACTUAL PRODUCT PREVIEW
            </span>
          </div>
          <BrowserFrame id={8} hero />
          <div className="product-note">
            <span>
              <i /> Real interface. Real product vision.
            </span>
            <Link to="/product-tour">
              Explore the experience <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
      <div className="business-strip">
        <span>
          BUILT FOR BUSINESSES
          <br />
          THAT THINK AHEAD
        </span>
        <strong>Startups</strong>
        <span className="strip-plus">+</span>
        <strong>Growing teams</strong>
        <span className="strip-plus">+</span>
        <strong>Small & medium businesses</strong>
        <span className="strip-plus">+</span>
        <strong>Modern organizations</strong>
      </div>
      <section className="section platform-section">
        <div className="section-title-row">
          <SectionHeading
            label="LESS SCATTER. MORE SYNERGY."
            title={"Everything your business needs.\nOne platform."}
            description="Stop switching between disconnected tools. Give every department a shared foundation to do its best work."
          />
          <Link to="/platform" className="text-link">
            Discover the platform <ArrowUpRight size={17} />
          </Link>
        </div>
        <ModuleGrid />
      </section>
      <RoleSection />
      <section className="section showcase-section">
        <SectionHeading
          label="NOT JUST A VISION. A REAL EXPERIENCE."
          title="Meet your next workspace."
          description="A closer look at the Operon experience. Explore the actual interface, one module at a time."
        />
        <Gallery
          module={search.module ?? "Executive Dashboard"}
          onModule={(module) => void navigate({ to: ".", search: { module }, resetScroll: false })}
        />
        <div className="center-link">
          <Link to="/product-tour" className="text-link">
            Explore the full product tour <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="workflow-section section">
        <SectionHeading
          label="CONNECTED BY DESIGN"
          title={"From planning to execution.\nEverything connected."}
          description="A shared platform vision that brings departments together, from the first opportunity to the final insight."
        />
        <div className="workflow">
          {["Sales", "Projects", "People", "Operations", "Finance", "Analytics"].map((s, i) => (
            <div key={s}>
              <span>0{i + 1}</span>
              <strong>{s}</strong>
              {i < 5 && <ArrowRight size={20} />}
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <SectionHeading label="THE OPERON WAY" title="Less complexity. More possibility." />
        <Principles />
      </section>
      <DevelopmentStatus />
      <FinalCTA />
    </>
  );
}
