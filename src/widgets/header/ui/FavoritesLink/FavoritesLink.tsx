import { IconLike, IconLikeFilled } from '@/shared/assets/icons';
import { ROUTES } from '@/shared/config';
import clsx from 'clsx';
import { NavLink } from 'react-router-dom';
import styles from './FavoritesLink.module.scss';

export const FavoritesLink = () => {
  return (
    <NavLink
      className={({ isActive }) => clsx(styles.favoritesLink, { [styles.active]: isActive })}
      to={ROUTES.favorites}
      aria-label='Перейти на страницу Избранное'
      rel='viewport'
    >
      <IconLike width={24} height={24} className={styles.iconLike} />
      <IconLikeFilled width={24} height={24} className={styles.iconLikeFilled} />
    </NavLink>
  );
};
