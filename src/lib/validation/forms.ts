import { z } from "zod";

export const inquirySchema = z.object({
  guardianName: z.string().min(2, "Guardian name is required."),
  phone: z.string().min(9, "Valid phone number is required."),
  email: z.string().email("Enter a valid email."),
  childName: z.string().min(2, "Child name is required."),
  childAge: z.coerce.number().min(3).max(12),
  desiredStage: z.enum(["Early Years", "Lower Primary", "Upper Primary"]),
  message: z.string().min(10, "Please provide a short message."),
  website: z.string().max(0).optional()
});

export const contactSchema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  email: z.string().email("Enter a valid email."),
  phone: z.string().min(9, "Valid phone number is required."),
  message: z.string().min(10, "Please provide a short message."),
  website: z.string().max(0).optional()
});

export type InquiryInput = z.infer<typeof inquirySchema>;
export type ContactInput = z.infer<typeof contactSchema>;
