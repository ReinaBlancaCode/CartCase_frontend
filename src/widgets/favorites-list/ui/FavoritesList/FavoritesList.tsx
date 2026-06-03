import { useLocation } from 'react-router';

import {
  FavoriteToggle,
  useDelayedRemovalInit,
  usePendingDeleteId,
} from '@/features/favorite-actions';

import { useGetFavorites } from '@/entities/favorite';
import { ProductGrid } from '@/entities/product';

import { useActionToast } from '@/shared/ui/action-toast';
import { EmptyState } from '@/shared/ui/empty-state';

import styles from './FavoritesList.module.scss';
import { type FavoritesListProps } from './FavoritesList.props';

export const FavoritesList = ({ title }: FavoritesListProps) => {
  useDelayedRemovalInit();

  const page = useLocation(); // Получаем текущий путь для условного рендеринга в случае пустого списка избранного на странице корзины

  const { open } = useActionToast(); // Инициализируем хук для отображения тостов при удалении товара из избранного

  const { favorites, isLoading, isError, error, refetch } = useGetFavorites();

  const pendingDeleteId = usePendingDeleteId(); // Получаем ID товара, который в процессе удаления

  // Убираем товар из отображения, если он в процессе удаления
  const visibleFavorites = favorites?.filter((item) => item.id !== pendingDeleteId);

  const isEmpty = visibleFavorites?.length === 0;

  if (isLoading) {
    return <div>Загрузка...</div>; /* Временный лоадер, пока нет ui-компонента лоадера */
  }

  if (isError) {
    return (
      // Временный блок для отображения ошибки, пока нет ui-компонента для ошибок
      <div>
        <span>{error?.message}</span>
        <button onClick={() => void refetch()}>Повторить попытку</button>
      </div>
    );
  }

  if (isEmpty && page.pathname === '/basket') return;

  if (isEmpty) {
    return (
      <EmptyState
        pageTitle='Избранное'
        title='В избранном пока пусто'
        text='Добавляйте товары, чтобы не потерять понравившиеся'
      />
    );
  }

  return (
    <section className={styles.favoritesSection}>
      <h2 className={styles.title}>{title}</h2>
      <ProductGrid
        productsData={visibleFavorites ?? []}
        renderActions={(product) => (
          <FavoriteToggle
            productId={product.id}
            isFavorite={product.is_favorite}
            onOpenToast={open}
          />
        )}
      />
    </section>
  );
};
