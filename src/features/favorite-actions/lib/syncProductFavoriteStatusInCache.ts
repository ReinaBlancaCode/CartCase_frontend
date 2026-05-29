import { ProductCardList, ProductDetailed } from '@/entities/product';
import { queryKeys } from '@/shared/config';
import { QueryClient } from '@tanstack/react-query';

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
  queryClient.setQueryData<ProductCardList>(queryKeys.products.catalog, (old) => {
    if (!old) return old;

    return old.map((item) => (item.id === productId ? { ...item, is_favorite: isFavorite } : item));
  });

  queryClient.setQueryData<ProductDetailed>(queryKeys.products.detail(productId), (old) => {
    if (!old) return old;

    return { ...old, is_favorite: isFavorite };
  });
};
