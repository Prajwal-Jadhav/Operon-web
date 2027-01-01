import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";
export const sendEnquiry = createServerFn({ method: "POST" })
  .inputValidator(contactSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      email: data.email,
      company: data.company,
      message: data.message,
    });
    if (error) {
      console.error("Enquiry could not be stored", error.code);
      return { ok: false };
    }
    return { ok: true };
  });
