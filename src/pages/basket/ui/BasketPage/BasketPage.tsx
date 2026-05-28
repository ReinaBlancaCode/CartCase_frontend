import { CartItemsListUI } from '@/components/CartItemsList';
import { CartSummary } from '@/components/CartSummary';
import { ToastComponent } from '@/components/ToastComponent';
import { ActionToastProvider } from '@/shared/ui/action-toast';
import { EmptyState } from '@/shared/ui/empty-state';
import { useState } from 'react';

import styles from './BasketPage.module.scss';


import { useCart } from '@/entities/cart/api/useCart';
import FavoritesPage from '@/pages/favorites';
import { useGetFavorites } from '@/entities/favorite';

export const BasketPage = () => {
  const { cart, clearCart } = useCart();
  const { favorites } = useGetFavorites();
  const basketProducts = cart?.cart_items;
  const avaliableProducts = basketProducts.filter((el) => el.is_available);
  const unavaliableProducts = basketProducts.filter((el) => !el.is_available);

  const favoriteProducts = favorites;

  const [isToastVisible, setIsToastVisible] = useState(false);

  const onCleanBasket = () => clearCart();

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
          {avaliableProducts && (
            <CartItemsListUI
              items={avaliableProducts}
              variant={'availableItems'}
              onClick={() => setIsToastVisible(true)}
            />
          )}

          {unavaliableProducts && (
            <CartItemsListUI items={unavaliableProducts} variant={'unavailableItems'} />
          )}
        </div>

        <CartSummary />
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
