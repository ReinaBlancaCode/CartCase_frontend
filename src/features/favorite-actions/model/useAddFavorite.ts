import { useMutation, useQueryClient } from '@tanstack/react-query';
import { addFavoriteReq } from '../api/addFavoriteReq';
import { queryKeys } from '@/shared/config';

import { syncProductFavoriteStatusInCache } from '../lib/syncProductFavoriteStatusInCache';

export const useAddFavorite = (productId: number) => {
  const queryClient = useQueryClient();

  const { mutate, data } = useMutation({
    mutationFn: () => addFavoriteReq(productId),
    mutationKey: queryKeys.favorites.add(productId),
    onSuccess: () => {
      (syncProductFavoriteStatusInCache(queryClient, productId, true),
        queryClient.invalidateQueries({ queryKey: ['favorites'] }));
    },
  });

  return { isFavorite: data?.is_favorite, addFavoriteMutate: mutate };
};
