import { z } from "zod";

export const createNoteSchema = z.object({
  title: z.string().trim().min(1).max(150),
  subject: z.string().trim().min(1).max(60),
  topic: z.string().trim().max(80).optional(),
  chapter: z.string().trim().max(80).optional(),
  content: z.string().max(100000).default(""),
  tags: z.array(z.string().trim().max(30)).max(10).optional(),
});

export const updateNoteSchema = createNoteSchema.partial().extend({
  isFavourite: z.boolean().optional(),
  isArchived: z.boolean().optional(),
  isTrashed: z.boolean().optional(),
});

export const noteListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
  q: z.string().trim().max(100).optional(),
  subject: z.string().trim().max(60).optional(),
  view: z.enum(["all", "favourite", "archived", "trash"]).default("all"),
}); 