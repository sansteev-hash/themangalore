import { contactFields } from "@/lib/contact/types";
import { saveLead } from "@/lib/data/submissions";
import { buildLeadAlert } from "@/lib/email/lead-alert";
import { isEmailConfigured, sendEmail } from "@/lib/email/resend";
import { getClientKey } from "@/lib/forms/client-key";
import { isFormsEnabled } from "@/lib/forms/config";
import { processFormSubmission } from "@/lib/forms/process-submission";
import { createRateLimiter } from "@/lib/rate-limit";
import { contactSchema, interestOptions } from "@/lib/validations/contact";

// 5 requests per 10 minutes per visitor (per server instance).
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

/**
 * Receives the free-quote form on the Tideveda page (public/index.html).
 * It's a public endpoint, so every input is validated on the server in
 * processFormSubmission(). Answers with the FormState as JSON.
 */
export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json(
      { status: "error", message: "Please send the form again." },
      { status: 400 },
    );
  }

  const state = await processFormSubmission(formData, {
    schema: contactSchema,
    fields: contactFields,
    enabled: isFormsEnabled(),
    clientKey: await getClientKey(),
    limiter,
    messages: {
      disabled: "The form isn't available right now. Please email us.",
      failure:
        "Something went wrong sending your request. Please try again or email us.",
    },
    onValid: async (lead) => {
      // The enquiry is delivered if it is saved OR emailed, so one broken
      // service (database or email) never loses a lead. Only when both fail
      // is the visitor asked to try again or use WhatsApp / email.
      let saved = false;
      let emailed = false;

      try {
        await saveLead(lead);
        saved = true;
      } catch (error) {
        console.error("[enquiry] save failed:", (error as Error).message);
      }

      if (isEmailConfigured()) {
        try {
          const label =
            interestOptions.find((o) => o.value === lead.interest)?.label ??
            lead.interest;
          await sendEmail({
            to: process.env.LEAD_ALERT_TO!,
            replyTo: lead.email,
            ...buildLeadAlert(lead, label),
          });
          emailed = true;
        } catch (error) {
          console.error(
            "[enquiry] alert email failed:",
            (error as Error).message,
          );
        }
      } else {
        console.error(
          "[enquiry] email alert not configured (RESEND_API_KEY, LEAD_ALERT_TO)",
        );
      }

      if (!saved && !emailed) {
        throw new Error("Enquiry could be neither saved nor emailed.");
      }
    },
  });

  return Response.json(state);
}
