import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import IconBasket from '@assets/icons/icon-basket.svg?react';
import IconBasketFilled from '@assets/icons/icon-basket-filled.svg?react';
import { ROUTES } from '@shared/config';
import styles from './BasketLink.module.scss';

export const BasketLink = () => {
  return (
    <NavLink
      to={ROUTES.Basket}
      className={({ isActive }) => clsx(styles.basketLink, { [styles.active]: isActive })}
      aria-label='Перейти на страницу Корзины'
    >
      <IconBasket className={styles.iconBasket} width={24} height={24} />
      <IconBasketFilled className={styles.iconBasketFilled} width={24} height={24} />
    </NavLink>
  );
};
