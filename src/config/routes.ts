export const ROUTES = {
  Catalog: '/catalog',
  ProductDetail: '/product',
  Basket: '/basket',
  Favorites: '/product/favorites',
} as const satisfies Record<string, string>;

export type Route = typeof ROUTES;
export type RouteKey = keyof Route;
export type RoutePath = Route[RouteKey];
