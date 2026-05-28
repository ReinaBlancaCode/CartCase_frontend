import { z } from 'zod';
import { productCardSchema } from '@/entities/product';


export const favoriteItemSchema = z.lazy(() => productCardSchema);
export type FavoriteItem = z.infer<typeof favoriteItemSchema>;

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

export const addFavoriteSchema = z.object({
  success: z.boolean(),
  product_id: z.number(),
  is_favorite: z.boolean(),
  total_items: z.number(),
  message: z.string(),
});

export type AddFavorite = z.infer<typeof addFavoriteSchema>;

export const deleteFavoriteSchema = addFavoriteSchema;

export type DeleteFavorite = AddFavorite;
