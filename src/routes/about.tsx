import { createFileRoute } from "@tanstack/react-router";
import { Network } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { DevelopmentStatus, FinalCTA } from "@/components/site";
import { pageHead } from "@/lib/product";
export const Route = createFileRoute("/about")({
  head: () => pageHead("About OPERON", "Meet the vision behind Operon, developed by Prajwal."),
  component: About,
});
function About() {
  return (
    <>
      <PageIntro
        label="A PRODUCT BY PRAJWAL"
        title="Built for a more connected business."
        description="Operon is an all-in-one business management and ERP platform being developed by Prajwal Jadhav. The idea is simple: bring projects, people, sales, finance and operations into one unified workspace."
      />
      <section className="section page-content about-grid">
        <article className="about-card dark-card">
          <img
            className="about-brand-icon"
            src="/operon-icon-transparent.png"
            alt=""
            aria-hidden="true"
          />
          <h2>
            One Platform. Every Team.
            <br />
            Complete Business Visibility.
          </h2>
          <p>
            Our vision is a business where departments work with shared context, and every role has
            a focused place to contribute.
          </p>
        </article>
        <article className="about-card">
          <Network size={30} />
          <h2>
            A practical vision.
            <br />A thoughtful foundation.
          </h2>
          <p>
            Our mission is to reduce the fragmentation of everyday business work through connected
            modules, clear interfaces and organized workspaces. This website introduces the
            product’s current UI and the direction of its development.
          </p>
        </article>
      </section>
      <DevelopmentStatus />
      <FinalCTA />
    </>
  );
}
