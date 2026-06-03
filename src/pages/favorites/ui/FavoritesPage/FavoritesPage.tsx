import clsx from 'clsx';

import { FavoritesList } from '@/widgets/favorites-list';

import { UndoToast } from '@/features/favorite-actions';

import styles from './FavoritesPage.module.scss';

export const FavoritesPage = () => {
  return (
    <div className={clsx(styles.favoritesPage)}>
      <h1 className='visually-hidden'>Избранное</h1>
      <UndoToast />
      <FavoritesList title='Избранное' />
    </div>
  );
};
