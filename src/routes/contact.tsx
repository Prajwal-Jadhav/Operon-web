import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { pageHead } from "@/lib/product";
import { sendEnquiry } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead("Contact", "Contact Operon at hello@operon.business or send a business enquiry."),
  component: Contact,
});
function Contact() {
  const [error, setError] = useState("");
  const send = useServerFn(sendEnquiry);
  const mutation = useMutation({ mutationFn: send });
  return (
    <>
      <PageIntro
        label="LET’S START A CONVERSATION"
        title="Your next chapter starts with connection."
        description="Have a question about Operon, its product direction or how it could support your business? We’d love to hear from you."
      />
      <section className="section page-content contact-layout">
        <div className="contact-info">
          <h2>Talk to the team behind Operon.</h2>
          <p>For business enquiries, product questions and partnership conversations.</p>
          <a href="mailto:hello@operon.business">
            <Mail size={19} />
            hello@operon.business <ArrowUpRight size={17} />
          </a>
          <p>A product by Prajwal.</p>
          <p className="form-note">
            Operon is currently in development. This is a product showcase, not a registration or
            subscription service.
          </p>
        </div>
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            setError("");
            const f = new FormData(e.currentTarget);
            const parsed = contactSchema.safeParse(Object.fromEntries(f));
            if (!parsed.success) {
              setError(parsed.error.issues[0]?.message ?? "Please check your details.");
              return;
            }
            mutation.mutate({ data: parsed.data });
          }}
        >
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="Full name"
          />
          <label htmlFor="email">Business email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@company.com"
          />
          <label htmlFor="company">
            Company <span>(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            maxLength={150}
            placeholder="Company name"
          />
          <label htmlFor="message">How can we help?</label>
          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            maxLength={4000}
            placeholder="Tell us a little about your business or question…"
          />
          <input className="trap" name="trap" tabIndex={-1} aria-hidden="true" autoComplete="off" />
          <button
            type="submit"
            className="button button-dark"
            disabled={mutation.isPending || mutation.data?.ok === true}
          >
            {mutation.isPending
              ? "Sending your enquiry…"
              : mutation.data?.ok
                ? "Enquiry received"
                : "Send Enquiry"}
            <ArrowUpRight size={16} />
          </button>
          {mutation.data?.ok ? (
            <p role="status" className="form-message">
              Thank you. Your enquiry has been received.
            </p>
          ) : error || mutation.isError || mutation.data?.ok === false ? (
            <p role="alert" className="form-message">
              {error || "We couldn’t send your enquiry. Please try again."}
            </p>
          ) : null}
          <p className="form-note">
            By sending an enquiry, you agree to our{" "}
            <Link to="/privacy" className="underline">
              Privacy Policy
            </Link>
            . We store your details to respond to your message.
          </p>
        </form>
      </section>
    </>
  );
}
