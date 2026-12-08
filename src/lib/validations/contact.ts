import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name is too long")
    .regex(/^[\p{L}\s.'-]+$/u, "Name can only contain letters"),

  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required")
    .refine(
      (v) => /^(?:\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")),
      "Enter a valid 10-digit Indian mobile number"
    ),

  // optional: empty is allowed, but if typed it must be a valid email
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address")]),

  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be under 1000 characters"),

  // spam trap (bots only)
  botcheck: z.boolean().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export type SubmitStatus = "idle" | "sending" | "sent" | "error";

export const contactDefaults: ContactFormValues = {
  name: "",
  phone: "",
  email: "",
  message: "",
  botcheck: false,
};