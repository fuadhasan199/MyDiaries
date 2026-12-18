import { z } from "zod";

export const createDiarySchema = z.object({
  title: z.string().trim().min(1).max(150),
  content: z.string().max(100000).default(""),
  date: z.coerce.date().optional(),
  category: z.string().trim().max(40).optional(),
  tags: z.array(z.string().trim().max(30)).max(10).optional(),
  images: z.array(z.string().url()).max(10).optional(),
});

export const updateDiarySchema = createDiarySchema.partial().extend({
  isFavourite: z.boolean().optional(),
  isArchived: z.boolean().optional(),
  isTrashed: z.boolean().optional(),
});

export const listQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
  q: z.string().trim().max(100).optional(),
  view: z.enum(["all", "favourite", "archived", "trash"]).default("all"),
});