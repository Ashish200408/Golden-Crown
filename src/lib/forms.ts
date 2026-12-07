import { z } from "zod";

const phone = z.string().trim().regex(/^(\+?91[\s-]?)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number");
const email = z.string().trim().email("Enter a valid email address").max(255);

export const serviceOptions = ["Security Guard Services", "Housekeeping Services", "Gardening Services", "Multiple Services"] as const;
export const positionOptions = ["Security Personnel", "Housekeeping Staff", "Gardening Staff"] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  company: z.string().trim().min(2, "Please enter your company or organization").max(150),
  phone,
  email,
  service: z.enum(serviceOptions, { message: "Please choose a service" }),
  location: z.string().trim().min(2, "Please enter the site location").max(150),
  manpower: z.string().trim().max(50).optional().default(""),
  details: z.string().trim().max(1500).optional().default(""),
});

export const careerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone,
  email: z.union([z.literal(""), email]).optional().default(""),
  position: z.enum(positionOptions, { message: "Please choose a position" }),
  location: z.string().trim().min(2, "Please enter your location").max(150),
  experience: z.string().trim().min(1, "Please describe your experience (or write 'Fresher')").max(200),
  message: z.string().trim().max(1000).optional().default(""),
});

export function toMessage(title: string, fields: Record<string, string>) {
  const lines = Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  return `${title}\n\n${lines.join("\n")}`;
}
