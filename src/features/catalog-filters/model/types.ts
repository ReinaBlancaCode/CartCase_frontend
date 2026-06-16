import z from 'zod';

const filterCategoryItemSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  slug: z.string().nullable(),
  parent_id: z.number().int().nullable(),
  external_code: z.string().nullable(),
  level: z.number().int(),
  filter_synonyms: z.string().nullable(),
});

const sortOptionsSchema = z.object({
  key: z.string(),
  label: z.string(),
  query_param: z.string(),
  value: z.union([z.string(), z.boolean()]),
});

export const filtersSchema = z.object({
  categories: z.array(filterCategoryItemSchema),
  subcategories: z.array(filterCategoryItemSchema),
  sort_options: z.array(sortOptionsSchema),
  countries: z.array(z.string()),
});

export type FiltersData = z.infer<typeof filtersSchema>;
