import clsx from 'clsx';
import { ActionToastProvider } from '@/shared/ui/action-toast';
import { UndoToast } from '@/features/favorite-actions';
import { FavoritesList } from '@/widgets/favorites-list';
import styles from './FavoritesPage.module.scss';

export const FavoritesPage = () => {
  return (
    <ActionToastProvider>
      <div className={clsx(styles.favoritesPage)}>
        <h1 className='visually-hidden'>Избранное</h1>
        <UndoToast />
        <FavoritesList title='Избранное' />
      </div>
    </ActionToastProvider>
  );
};
