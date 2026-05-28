import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/shared/config';
import { request } from '@/shared/api';
import { favoritesResponseSchema } from '../model/types';

// Получение списка избранных товаров
export const useGetFavorites = () => {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: queryKeys.favorites.all,
    queryFn: async () => await request('/api/favorites', favoritesResponseSchema),
  });

  return {
    favorites: data?.items,
    isLoading,
    isError,
    error,
    refetch,
  };
};
