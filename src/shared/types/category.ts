import { z } from 'zod';

const categoryItemSchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
  parent_id: z.number().nullable(),
  external_code: z.string().nullable(),
  level: z.number(),
  filter_synonyms: z.string().nullable(),
});

// /catalog/categories
export const categoryResponseSchema = z.array(categoryItemSchema);

export type CategoryResponse = z.infer<typeof categoryItemSchema>;
