import { FavoriteItem } from '@/types/favorites';

export interface FavoritesListProps {
  title?: string;
  favoriteProducts: FavoriteItem[];
}
