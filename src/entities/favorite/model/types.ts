import { z } from 'zod';

export const favoriteItemSchema = z.object({
  id: z.number().int(),
  name: z.string(),
  rating: z.number().nullable(),
  reviews_count: z.number().int().nullable(),
  price: z.number(),
  old_price: z.number().nullable(),
  has_discount: z.boolean(),
  discount_percent: z.number().nullable(),
  currency: z.string(),
  image: z.string().nullable(),
  stock: z.number().int(),
  is_available: z.boolean(),
  is_critical_stock: z.boolean(),
  is_new: z.boolean(),
  is_best_seller: z.boolean(),
  is_special_offer: z.boolean(),
  category_id: z.number().int().nullable(),
  breadcrumbs: z.array(
    z.object({
      id: z.number().int(),
      name: z.string(),
      slug: z.string().nullable(),
    })
  ),
  is_favorite: z.boolean().default(false),
});

export type FavoriteItem = z.infer<typeof favoriteItemSchema>;

// /favorites
export const favoritesResponseSchema = z.object({
  items: z.array(favoriteItemSchema),
  total_items: z.number().int(),
  summary: z.object({
    total_items: z.number().int(),
    is_empty: z.boolean(),
  }),
});

export type FavoritesResponse = z.infer<typeof favoritesResponseSchema>;

export const addFavoriteSchema = z.object({
  success: z.boolean(),
  product_id: z.number().int(),
  is_favorite: z.boolean(),
  total_items: z.number().int(),
  message: z.string(),
});

export type AddFavorite = z.infer<typeof addFavoriteSchema>;

export const deleteFavoriteSchema = addFavoriteSchema;
export type DeleteFavorite = AddFavorite;
