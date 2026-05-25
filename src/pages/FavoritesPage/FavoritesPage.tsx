import { EmptyState } from '@/components/EmptyState';
import { FavoritesList } from '@/components/FavoritesList';
import { useGetFavorites } from '@/hooks';
import { favoritesDeleteState } from '@/store';
import clsx from 'clsx';
import { useEffect } from 'react';
import styles from './FavoritesPage.module.scss';
import { UndoToast } from './UndoToast/UndoToast';

const FavoritesPage = () => {
  const favoritesState = favoritesDeleteState;
  const { favorites, isLoading, isError, error, refetch } = useGetFavorites();

  const pendingDeleteId = favoritesState((state) => state.pendingDeleteId);
  const visibleFavorites = favorites?.filter((item) => item.id !== pendingDeleteId);

  const location = useLocation();
  const isInBasket = location.pathname.includes('basket');

  useEffect(() => {
    favoritesState.setState({ removalMode: 'delayed' });

    return () => {
      favoritesState.getState().commitPendingDeletes();
      favoritesState.setState({ removalMode: 'immediate' });
    };
  }, [favoritesState]);

  const isEmpty = visibleFavorites?.length === 0;

  const renderContent = () => {
    if (isLoading) {
      return <div>Загрузка...</div>; /* Временный лоадер, пока нет ui-компонента лоадера */
    }

    if (isError) {
      return (
        // Временный блок для отображения ошибки, пока нет ui-компонента для ошибок
        <div>
          <span>{error?.message}</span>
          <button onClick={() => refetch()}>Повторить попытку</button>
        </div>
      );
    }

    if (isEmpty) {
      return (
        <EmptyState
          pageTitle='Избранное'
          title='В избранном пока пусто'
          text='Добавляйте товары, чтобы не потерять понравившиеся'
        />
      );
    } else {
      return <FavoritesList title='Избранное' favoriteProducts={visibleFavorites ?? []} />;
    }
  };

  return (
    <div className={clsx(styles.favoritesPage, { [styles.empty]: isEmpty })}>
      <h1 className='visually-hidden'>Избранное</h1>
      <UndoToast />
      {renderContent()}
    </div>
  );
};

export default FavoritesPage;
