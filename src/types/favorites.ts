import { z } from 'zod';
import { productSchema } from './product';

const favoriteItemSchema = productSchema
  .omit({
    article: true,
    short_description: true,
    description: true,
    manufacturer_country: true,
    images: true,
    rating: true,
    reviews_count: true,
    is_new: true,
    is_best_seller: true,
    is_special_offer: true,
  })
  .extend({
    image: z.string(),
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
