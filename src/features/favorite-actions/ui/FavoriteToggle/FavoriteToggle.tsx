import { memo } from 'react';

import { LikeButton } from '@/shared/ui/like-button';

import { favoritesDeleteState } from '../../model/favoritesDeleteState';
import { useAddFavorite } from '../../model/useAddFavorite';
import { useDeleteFavorite } from '../../model/useDeleteFavorite';
import { type ToggleFavoriteProps } from './FavoriteToggle.props';

export const FavoriteToggle = memo(
  ({
    productId,
    className,
    isFavorite,
    width = 24,
    height = 24,
    onOpenToast,
  }: ToggleFavoriteProps) => {
    const { addFavoriteMutate } = useAddFavorite(productId); // хук для добавления товара в избранное
    const { deleteFavoriteMutate } = useDeleteFavorite(productId); // хук для удаления товара из избранного
    const favoritesMutate = favoritesDeleteState((state) => state.startPendingDelete); // функция для управления отложенным удалением с поддержкой отмены

    const toggleFavorite = () => {
      if (!isFavorite) {
        addFavoriteMutate();
      } else {
        onOpenToast?.();
        favoritesMutate(() => deleteFavoriteMutate(), productId);
      }
    };

    return (
      <LikeButton
        className={className}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavorite();
        }}
        isLiked={isFavorite}
        width={width}
        height={height}
        onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite();
          }
        }}
      />
    );
  }
);

FavoriteToggle.displayName = 'FavoriteToggle';
