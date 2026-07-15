import { z } from "zod";

const currentYear = new Date().getFullYear();

export const paperCreateSchema = z.object({
  title: z.string().trim().min(2).max(180),
  description: z.string().trim().max(2000).optional().default(""),
  category: z.string().trim().min(2).max(80),
  subject: z.string().trim().min(2).max(120),
  semester: z.coerce.number().int().min(1).max(12),
  year: z.coerce.number().int().min(1990).max(currentYear + 1),
  university: z.string().trim().min(2).max(160),
  isPublished: z
    .union([z.boolean(), z.enum(["true", "false"])])
    .optional()
    .transform((value) => value === true || value === "true"),
});

export const paperUpdateSchema = paperCreateSchema.partial();

export const paperQuerySchema = z.object({
  search: z.string().trim().optional(),
  category: z.string().trim().optional(),
  subject: z.string().trim().optional(),
  semester: z.coerce.number().int().min(1).max(12).optional(),
  year: z.coerce.number().int().min(1990).max(currentYear + 1).optional(),
  status: z.enum(["draft", "published", "archived"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
  sort: z.enum(["newest", "oldest", "title", "downloads"]).default("newest"),
});
