import { z } from "zod";
import { contactLimits } from "@/lib/contact/types";

/** Treatments a visitor can ask about. Values are stored in the leads table. */
export const interestOptions = [
  { value: "knee-replacement", label: "Knee replacement" },
  { value: "hip-replacement", label: "Hip replacement" },
  { value: "heart-bypass", label: "Heart bypass surgery" },
  { value: "heart-valve", label: "Heart valve replacement" },
  { value: "angioplasty", label: "Angioplasty with stent" },
  { value: "spine-surgery", label: "Spine surgery" },
  { value: "dental", label: "Dental implants or dental work" },
  { value: "ivf", label: "IVF / fertility" },
  { value: "health-checkup", label: "Health check-up" },
  { value: "wellness", label: "Nature cure / Ayurveda programme" },
  { value: "partnership", label: "Partnership enquiry" },
  { value: "not-sure", label: "Not sure yet" },
];

const interestValues = interestOptions.map((o) => o.value) as [
  string,
  ...string[],
];

const optionalText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer.`)
    .optional()
    .transform((value) => value || undefined);

/** Server-side rules for the contact form. Never trust browser checks alone. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(contactLimits.name.min, "Please enter your name.")
    .max(contactLimits.name.max, "Please use a shorter name."),
  email: z
    .string()
    .trim()
    .max(contactLimits.email.max, "Please use a shorter email address.")
    .pipe(z.email("Please enter a valid email address.")),
  phone: optionalText(contactLimits.phone.max, "Phone number").pipe(
    z
      .string()
      .regex(/^[+\d\s()-]+$/, "Please enter a valid phone number.")
      .optional(),
  ),
  // Stored in the "company" column: holds the visitor's country.
  company: optionalText(contactLimits.company.max, "Country"),
  interest: z.enum(interestValues, {
    error: "Please choose the treatment you need.",
  }),
  message: z
    .string()
    .trim()
    .min(
      contactLimits.message.min,
      `Please tell us a little more (at least ${contactLimits.message.min} characters).`,
    )
    .max(
      contactLimits.message.max,
      `Please keep your message under ${contactLimits.message.max} characters.`,
    ),
});

export type ContactInput = z.infer<typeof contactSchema>;
