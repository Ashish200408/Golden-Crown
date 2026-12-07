import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/forms";

const base = { name: "Ravi Kumar", company: "Sun Solar", phone: "9876543210", email: "a@b.in", service: "Security Guard Services", location: "Tumkur" };

describe("enquiry form", () => {
  it("accepts a complete enquiry", () => expect(enquirySchema.safeParse(base).success).toBe(true));
  it("rejects an invalid mobile number", () => expect(enquirySchema.safeParse({ ...base, phone: "12345" }).success).toBe(false));
  it("requires a listed service", () => expect(enquirySchema.safeParse({ ...base, service: "Plumbing" }).success).toBe(false));
});
