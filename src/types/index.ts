export type { TScreenType } from './screenTypes';

// product.ts
export {
  productDetailedSchema,
  productCardListSchema,
  type ProductDetailed,
  type ProductCard,
  type ProductResponse,
  type ProductCardListResponse,
} from './product';

// favorites
export {
  favoritesResponseSchema,
  addFavoriteSchema,
  deleteFavoriteSchema,
  type FavoritesResponse,
  type FavoriteItem,
  type AddFavorite,
  type DeleteFavorite,
} from './favorites';

//category
export { categoryResponseSchema, type CategoryResponse } from './category';
