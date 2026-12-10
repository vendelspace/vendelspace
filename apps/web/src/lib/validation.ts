import { z } from "zod";

export const waitlistSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(120),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "Enter a valid phone number")
    .refine((v) => v.replace(/\D/g, "").length >= 7, "Enter a valid phone number"),
  // Honeypot: real users leave this empty.
  website: z.string().max(0).optional(),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
