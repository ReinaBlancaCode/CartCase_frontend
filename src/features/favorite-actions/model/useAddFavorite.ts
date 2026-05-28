import { useMutation } from '@tanstack/react-query';
import { addFavoriteReq } from '../api/addFavoriteReq';
import { queryKeys } from '@/shared/config';

export const useAddFavorite = (productId: number) => {
  const { mutate, data } = useMutation({
    mutationFn: () => addFavoriteReq(productId),
    mutationKey: queryKeys.favorites.add(productId),
  });

  return { isFavorite: data?.is_favorite, addFavoriteMutate: mutate };
};
