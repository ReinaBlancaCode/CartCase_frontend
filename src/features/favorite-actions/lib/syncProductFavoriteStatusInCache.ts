import { type QueryClient } from '@tanstack/react-query';

import { type CartSummary } from '@/entities/cart';
import { type ProductCardList, type ProductDetailed } from '@/entities/product';

import { queryKeys } from '@/shared/config';

type SyncProductFavoriteStatusInCache = (
  queryClient: QueryClient,
  productId: number,
  isFavorite: boolean
) => void;

// Функция для синхронизации статуса избранного товара в кэше React Query после добавления или удаления из избранного,
// чтобы изменения были видны в UI без необходимости повторного запроса данных
export const syncProductFavoriteStatusInCache: SyncProductFavoriteStatusInCache = (
  queryClient,
  productId,
  isFavorite
) => {
  // ----- Обновление данных в кэше у каталога товаров ----- //
  queryClient.setQueriesData<ProductCardList>({ queryKey: [queryKeys.products.catalog] }, (old) => {
    if (!old) return old;

    return old.map((item) => (item.id === productId ? { ...item, is_favorite: isFavorite } : item));
  });

  // ----- Обновление данных в кэше у страницы товара ----- //
  queryClient.setQueryData<ProductDetailed>(queryKeys.products.detail(productId), (old) => {
    if (!old) return old;

    return { ...old, is_favorite: isFavorite };
  });

  // ----- Обновление данных в кэше у похожих товаров ----- //
  queryClient.setQueriesData<ProductCardList>({ queryKey: ['similar'] }, (old) => {
    if (!old) return old;

    return old.map((item) => (item.id === productId ? { ...item, is_favorite: isFavorite } : item));
  });

  queryClient.setQueryData<CartSummary>(['cart'], (old) => {
    if (!old) return old;

    return {
      ...old,
      cart_items: old.cart_items.map((item) =>
        item.product_id === productId ? { ...item, is_favorite: isFavorite } : item
      ),
    };
  });
};
