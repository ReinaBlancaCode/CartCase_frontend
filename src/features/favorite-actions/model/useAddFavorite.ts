import { useMutation, useQueryClient } from '@tanstack/react-query';

import { queryKeys } from '@/shared/config';

import { addFavoriteReq } from '../api/addFavoriteReq';
import { syncProductFavoriteStatusInCache } from '../lib/syncProductFavoriteStatusInCache';

export const useAddFavorite = (productId: number) => {
  const queryClient = useQueryClient();

  const { mutate, data } = useMutation({
    mutationFn: () => addFavoriteReq(productId),
    mutationKey: queryKeys.favorites.add(productId),
    onSuccess: () => {
      syncProductFavoriteStatusInCache(queryClient, productId, true);
    },
  });

  return { isFavorite: data?.is_favorite, addFavoriteMutate: mutate };
};
