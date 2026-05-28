import { useState } from 'react';
import { useActionToast } from '@/shared/ui/action-toast';
import { LikeButton } from '@/shared/ui/like-button';
import { favoritesDeleteState } from '../../model/favoritesDeleteState';
import { useAddFavorite } from '../../model/useAddFavorite';
import { useDeleteFavorite } from '../../model/useDeleteFavorite';
import { ToggleFavoriteProps } from './FavoriteToggle.props';

export const FavoriteToggle = ({
  productId,
  className,
  isFavorite,
  width = 21,
  height = 18,
}: ToggleFavoriteProps) => {
  const [isLiked, setIsLiked] = useState(isFavorite);
  const { addFavoriteMutate } = useAddFavorite(productId); // хук для добавления товара в избранное
  const { deleteFavoriteMutate } = useDeleteFavorite(productId); // хук для удаления товара из избранного
  const favoritesMutate = favoritesDeleteState((state) => state.startPendingDelete); // функция для управления отложенным удалением с поддержкой отмены
  const { open } = useActionToast(); // функция для отображения тоста при удалении товара из избранного

  const toggleFavorite = () => {
    if (!isLiked) {
      addFavoriteMutate();
      setIsLiked(true);
    } else {
      open();
      favoritesMutate(() => deleteFavoriteMutate(), productId);
      setIsLiked(false);
    }
  };

  return (
    <LikeButton
      className={className}
      onClick={() => toggleFavorite()}
      isLiked={isLiked}
      width={width}
      height={height}
    />
  );
};
