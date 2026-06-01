import { IconBasket, IconBasketFilled } from '@/shared/assets/icons';
import { ROUTES } from '@/shared/config';
import clsx from 'clsx';
import { NavLink } from 'react-router-dom';
import styles from './BasketLink.module.scss';
import { useCart } from '@/entities/cart/api/useCart';

export const BasketLink = () => {
  const { cart } = useCart();

  const countArticles = cart?.cart_items.length || 0;

  return (
    <NavLink
      to={ROUTES.basket}
      className={({ isActive }) => clsx(styles.basketLink, { [styles.active]: isActive })}
      aria-label='Перейти на страницу Корзины'
    >
      <IconBasket className={styles.iconBasket} width={24} height={24} />
      <IconBasketFilled className={styles.iconBasketFilled} width={24} height={24} />
      {countArticles > 0 && <span className={styles.basketCountArticles}>{countArticles}</span>}
    </NavLink>
  );
};
