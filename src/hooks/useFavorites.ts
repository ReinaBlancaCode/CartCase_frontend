import { request } from '@/api';
import { queryKeys } from '@/config';
import { favoritesDeleteState } from '@/store';
import {
  addFavoriteSchema,
  deleteFavoriteSchema,
  type FavoritesResponse,
  favoritesResponseSchema,
} from '@/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const userId = '2';

// Получение списка избранных товаров
export const useGetFavorites = () => {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: queryKeys.favorites.all,
    queryFn: async () =>
      await request('/api/favorites', favoritesResponseSchema, {
        headers: { 'X-User-Id': userId },
      }),
  });

  return {
    favorites: data?.items,
    isLoading,
    isError,
    error,
    refetch,
  };
};

// Добавление товара в избранное
export const useAddFavorite = (productId: number) => {
  const { mutate, data } = useMutation({
    mutationFn: () =>
      request('/api/favorites/items', addFavoriteSchema, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-User-Id': userId },
        body: JSON.stringify({ product_id: productId }),
      }),

    mutationKey: queryKeys.favorites.add(productId),
  });

  return { isFavorite: data?.is_favorite, addFavoriteMutate: mutate };
};

// Удаление товара из избранного
export const useDeleteFavorite = (productId: number) => {
  const queryClient = useQueryClient();

  const { mutate, data } = useMutation({
    mutationFn: () =>
      request(`/api/favorites/items/${productId}`, deleteFavoriteSchema, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', 'X-User-Id': userId },
      }),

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
