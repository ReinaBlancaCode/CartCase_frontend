import z from 'zod';

export const ProductSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.string().optional(),
  article: z.string().optional(),
  price: z.object({
    new: z.number(),
    old: z.number().nullable(),
    currency: z.string(),
  }),
  rating: z.number(),
  reviewsCount: z.number().optional(),
  stock: z.number(),
  manufacturerCountry: z.string().optional(),
  deliveryDays: z.string().optional(),
  thumbnail: z.string().optional(),
  images: z.array(z.string()),
  descriptionShort: z.string().optional(),
  descriptionFull: z.string().optional(),
  isAvailable: z.boolean(),
  isDiscounted: z.boolean(),
  discountNumber: z.number().optional(),
  categoryId: z.number().optional()
});

export type Product = z.infer<typeof ProductSchema> & { favorite: boolean };
