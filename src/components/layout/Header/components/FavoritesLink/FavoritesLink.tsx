import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import IconLike from '@assets/icons/icon-like.svg?react';
import IconLikeFilled from '@assets/icons/icon-like-filled.svg?react';
import { ROUTES } from '@/shared/config';
import styles from './FavoritesLink.module.scss';

export const FavoritesLink = () => {
  return (
    <NavLink
      className={({ isActive }) => clsx(styles.favoritesLink, { [styles.active]: isActive })}
      to={ROUTES.Favorites}
      aria-label='Перейти на страницу Избранное'
      rel='viewport'
    >
      <IconLike width={24} height={24} className={styles.iconLike} />
      <IconLikeFilled width={24} height={24} className={styles.iconLikeFilled} />
    </NavLink>
  );
};
