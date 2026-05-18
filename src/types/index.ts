export type { TScreenType } from './screenTypes';

// product.ts
export {
  productSchema,
  productCardListSchema,
  productCardSchema,
  type Product,
  type ProductCard,
  type ProductCardListResponse,
  type ProductResponse,
} from './product';

// favorites
export { favoritesResponseSchema, type FavoritesResponse } from './favorites';

//category
export { categoryResponseSchema, type CategoryResponse } from './category';
