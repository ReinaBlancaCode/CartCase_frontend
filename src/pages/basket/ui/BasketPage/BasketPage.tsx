import { CartItemsListUI } from '@/components/CartItemsList';
import { CartSummary } from '@/components/CartSummary';
import { ToastComponent } from '@/components/ToastComponent';
import { ActionToastProvider } from '@/shared/ui/action-toast';
import { EmptyState } from '@/shared/ui/empty-state';
import { useBasketState } from '@/store/useBasketState';
import { useProductsState } from '@/store/useProductsState';
import { useState } from 'react';
// import FavoritesPage from '../FavoritesPage';

import styles from './BasketPage.module.scss';
import FavoritesPage from '@/pages/favorites';

export const BasketPage = () => {
  const basketProducts = useBasketState((state) => state.products);
  const avaliableProducts = basketProducts.filter((el) => el.stock > 0);
  const unavaliableProducts = basketProducts.filter((el) => el.stock === 0);

  const totalItems = basketProducts.reduce((total, product) => total + product.itemsCount, 0);
  const totalSum = basketProducts.reduce(
    (total, product) => total + product.old_price * product.itemsCount,
    0
  );

  const discountSum = Math.round(totalSum * 0.166666667); // заменить, когда будет реальная скидка (старая цена)

  const favoriteProducts = useProductsState((state) => state.favorites);

  const [isToastVisible, setIsToastVisible] = useState(false);

  const onCleanBasket = useBasketState((state) => state.clearBasket);

  if (!basketProducts || basketProducts.length === 0)
    return (
      <>
        <div className={styles.basketEmptyList}>
          <h2 className={styles.basketEmptyListTitle}>Корзина</h2>
          <EmptyState
            title={'Ваша корзина пуста'}
            text={'Пока пусто… Но идеальные средства уже ждут вас в каталоге!'}
            className={styles.basketEmptyListContent}
          />
        </div>
        {favoriteProducts && (
          <div className={styles.basketEmptyFavorites}>
            <FavoritesPage />
          </div>
        )}
      </>
    );

  return (
    <ActionToastProvider>
      <section className={styles.basketPageSection}>
        <div className={styles.basketListGroups}>
          <CartItemsListUI
            items={avaliableProducts}
            variant={'availableItems'}
            onClick={() => setIsToastVisible(true)}
          />
          <CartItemsListUI items={unavaliableProducts} variant={'unavailableItems'} />
        </div>

        <CartSummary
          items={totalItems}
          sum={totalSum}
          discount={discountSum}
          promos={[
            {
              name: 'NEW',
              discription: '-15% на весь заказ',
              promoDiscount: 15,
            },
          ]}
        />
      </section>

      {isToastVisible && (
        <ToastComponent
          onClose={() => setIsToastVisible(false)}
          onConfirm={() => {
            onCleanBasket();
            setIsToastVisible(false);
          }}
        />
      )}
    </ActionToastProvider>
  );
};
