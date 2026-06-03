import { useQueryClient, useMutation } from '@tanstack/react-query';
import { deleteFavoriteReq } from '../api/deleteFavoriteReq';
import { queryKeys } from '@/shared/config';
import { type FavoritesResponse } from '@/entities/favorite';
import { favoritesDeleteState } from './favoritesDeleteState';
import { syncProductFavoriteStatusInCache } from '../lib/syncProductFavoriteStatusInCache';

export const useDeleteFavorite = (productId: number) => {
  const queryClient = useQueryClient();

  const { mutate, data } = useMutation({
    mutationFn: () => deleteFavoriteReq(productId),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: queryKeys.favorites.all });

      // Сохранение предыдущего состояния избранного для возможности отката в случае ошибки
      const previousFavorites = queryClient.getQueryData<FavoritesResponse>(
        queryKeys.favorites.all
      );

      queryClient.setQueryData<FavoritesResponse>(queryKeys.favorites.all, (old) => {
        if (!old) return old;

        const nextItems = old.items.filter((item) => item.id !== productId); // Удаляем товар из списка избранного в кэше React Query

        return {
          ...old,
          items: nextItems,
          total_items: nextItems.length,
          summary: {
            ...old.summary,
            total_items: nextItems.length,
            is_empty: nextItems.length === 0,
          },
        };
      });

      return { previousFavorites };
    },

    onSuccess: () => {
      favoritesDeleteState.getState().completePendingDelete(productId); // Подтверждение удаления товара из избранного в UI с помощью функции из zustand
      syncProductFavoriteStatusInCache(queryClient, productId, false);
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },

    onError: (_, __, context) => {
      // Откат к предыдущему состоянию избранного
      if (context?.previousFavorites) {
        queryClient.setQueryData(queryKeys.favorites.all, context.previousFavorites);
      }

      favoritesDeleteState.getState().failDelete(productId); // Откат UI к состоянию до удаления товара из избранного с помощью функции из zustand
    },

    mutationKey: queryKeys.favorites.delete(productId),
  });

  return { isFavorite: data?.is_favorite, deleteFavoriteMutate: mutate };
};
