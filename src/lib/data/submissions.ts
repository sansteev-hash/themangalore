import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type { ContactInput } from "@/lib/validations/contact";

/** Stores a contact-form enquiry. Throws if it can't be saved. */
export async function saveLead(lead: ContactInput) {
  const { error } = await createSupabaseAdminClient()
    .from("leads")
    .insert({
      name: lead.name,
      email: lead.email,
      phone: lead.phone ?? null,
      company: lead.company ?? null,
      interest: lead.interest,
      message: lead.message,
    });

  if (error) throw new Error(`Could not save lead: ${error.message}`);
}
