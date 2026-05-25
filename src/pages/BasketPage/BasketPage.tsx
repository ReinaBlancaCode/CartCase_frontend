import { useState } from 'react';
import styles from './BasketPage.module.scss';
import { BusketSummary } from '@/components/BasketSummary';
import { BasketItemsListUI } from '@/components/BasketItemsList';
import { EmptyState } from '@/components/EmptyState';
import { useBasketState } from '@/store/useBasketState';
import { useProductsState } from '@/store/useProductsState';
import FavoritesPage from '../FavoritesPage';
import { ToastComponent } from '@/components/ui/toastComponent/toastComponent';

const BasketPage = () => {
  const basketProducts = useBasketState((state) => state.products);
  const avaliableProducts = basketProducts.filter((el) => el.stock > 0);
  const unavaliableProducts = basketProducts.filter((el) => el.stock === 0);

  const totalItems = basketProducts.reduce((total, product) => total + product.itemsCount, 0);
  const totalSum = basketProducts.reduce(
    (total, product) => total + product.price.old * product.itemsCount,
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
    <>
      <section className={styles.basketPageSection}>
        <div className={styles.basketListGroups}>
          <BasketItemsListUI
            items={avaliableProducts}
            variant={'availableItems'}
            onClick={() => setIsToastVisible(true)}
          />
          <BasketItemsListUI items={unavaliableProducts} variant={'unavailableItems'} />
        </div>

        <BusketSummary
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
    </>
  );
};

export default BasketPage;
