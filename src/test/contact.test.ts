import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact-schema";
import { screens, modules } from "@/lib/product";
describe("Operon enquiry and showcase requirements", () => {
  it("accepts a business enquiry without a company", () => {
    expect(
      contactSchema.parse({
        name: "Taylor Demo",
        email: "taylor@example.com",
        message: "Please tell me about the product.",
      }).company,
    ).toBe("");
  });
  it("rejects an invalid email", () => {
    expect(
      contactSchema.safeParse({
        name: "Taylor Demo",
        email: "invalid",
        message: "Please tell me about the product.",
      }).success,
    ).toBe(false);
  });
  it("rejects an empty enquiry", () => {
    expect(
      contactSchema.safeParse({ name: "", email: "taylor@example.com", message: "" }).success,
    ).toBe(false);
  });
  it("includes every supplied screenshot once", () => {
    expect(screens.map((s) => s.id).sort((a, b) => a - b)).toEqual(
      Array.from({ length: 21 }, (_, i) => i + 1),
    );
  });
  it("marks developing modules rather than claiming a launched ERP", () => {
    expect(modules.filter((m) => m.status === "In Development").map((m) => m.name)).toEqual([
      "CRM & Sales",
      "HR & People",
      "Finance & Accounting",
      "Inventory & Procurement",
      "Support Management",
    ]);
  });
});
