import { z } from 'zod';
import { productCardSchema } from './product';

export const favoriteItemSchema = productCardSchema.omit({
  rating: true,
  reviews_count: true,
  is_new: true,
  is_best_seller: true,
  is_special_offer: true,
  discount_percent: true,
  currency: true,
});

// /favorites
export const favoritesResponseSchema = z.object({
  items: z.array(favoriteItemSchema),
  total_items: z.number(),
  summary: z.object({
    total_items: z.number(),
    is_empty: z.boolean(),
  }),
});

export type FavoritesResponse = z.infer<typeof favoritesResponseSchema>;
