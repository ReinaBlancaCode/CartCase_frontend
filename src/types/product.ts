import z from 'zod';

export const productSchema = z.object({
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
  categoryId: z.number().optional(),
});

export type Product = z.infer<typeof productSchema> & { favorite: boolean };

export const validSchema = z.object({
  id: z.number(),
  name: z.string(),
  article: z.string(),
  short_description: z.string(),
  description: z.string(),
  manufacturer_country: z.string(),
  rating: z.number().nullable(),
  reviews_count: z.number(),
  price: z.number(),
  old_price: z.number().nullable(),
  has_discount: z.boolean(),
  images: z.array(z.string()),
  stock: z.number(),
  is_available: z.boolean(),
  is_critical_stock: z.boolean(),
  is_new: z.boolean(),
  is_best_seller: z.boolean(),
  is_special_offer: z.boolean(),
  category_id: z.number(),
  isFavorite: z.boolean().optional(),
});

export type ValidProduct = z.infer<typeof validSchema>;
