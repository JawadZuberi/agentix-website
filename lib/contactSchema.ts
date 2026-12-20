import { z } from "zod";

/** Shared by the client form and the API route so validation stays in sync. */
export const contactSchema = z.object({
  name: z.string().trim().max(120, "Use up to 120 characters.").min(2, "Please enter your name."),
  email: z.string().trim().max(254, "Use up to 254 characters.").email("Please enter a valid email."),
  phone: z.string().trim().max(50, "Use up to 50 characters.").optional(),
  company: z.string().trim().max(180, "Use up to 180 characters.").optional(),
  service: z.string().trim().max(180, "Use up to 180 characters.").optional(),
  budget: z.string().trim().max(80, "Use up to 80 characters.").optional(),
  message: z.string().trim().max(5000, "Use up to 5,000 characters.").min(10, "Tell us a little more (10+ characters)."),
  // Honeypot — humans never see this field. If it's filled, the API route
  // silently accepts and drops the request (no 422, so bots learn nothing).
  website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const budgets = [
  "Not sure yet",
  "< $10k",
  "$10k–$25k",
  "$25k–$50k",
  "$50k+",
] as const;

