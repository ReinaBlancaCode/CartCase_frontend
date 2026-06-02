export const ROUTES = {
  catalog: '/catalog',
  productDetail: '/product',
  basket: '/basket',
  favorites: '/favorites',
  orderStatus: '/order-success',
} as const satisfies Record<string, string>;

export type Route = typeof ROUTES;
export type RouteKey = keyof Route;
export type RoutePath = Route[RouteKey];
