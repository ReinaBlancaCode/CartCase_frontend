/**
 * TanStack React Query key factory
 * Централизованное управление queryKey и mutationKey
 */

export const queryKeys = {
  favorites: {
    all: ['favorites'],
    add: (productId: number) => ['favorites', 'add', productId],
    delete: (productId: number) => ['favorites', 'delete', productId],
  },

  products: {
    detail: (productId: number | undefined) => ['product', productId],
    catalog: ['products'],
    similar: (categoryId: number) => ['similar', categoryId],
  },
  filtersData: ['filtersData'],
} as const;
