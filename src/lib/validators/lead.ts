import { z } from "zod";

export const LeadStatusSchema = z.enum(["NEW", "CONTACTED", "CONVERTED"]);

export const LeadCreateSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(190),
  source: z.string().min(2).max(120).default("Website"),
  status: LeadStatusSchema.default("NEW")
});

export const LeadUpdateSchema = LeadCreateSchema.partial().refine(
  (v) => Object.keys(v).length > 0,
  "Provide at least one field to update"
);

export const LeadNoteCreateSchema = z.object({
  content: z.string().min(1).max(2000)
});

