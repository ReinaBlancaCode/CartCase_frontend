import { useState } from 'react';

import { CartItemsListUI } from '@/components/CartItemsList';
import { CartSummary } from '@/components/CartSummary';
import { ToastComponent } from '@/components/ToastComponent';

import { FavoritesList } from '@/widgets/favorites-list';
import { SimilarProducts } from '@/widgets/similar-products';

import { UndoToast } from '@/features/favorite-actions';

import { useCart } from '@/entities/cart/api/useCart';
import { useGetFavorites } from '@/entities/favorite';

import { EmptyState } from '@/shared/ui/empty-state';

import styles from './BasketPage.module.scss';

export const BasketPage = () => {
  const { cart, clearCart, isSuccess, isLoading } = useCart();
  const [similarById, setSimilarById] = useState<number | null>(null);
  const [similarProductId, setSimilarProductId] = useState<number | null>(null);

  const { favorites } = useGetFavorites();
  const basketProducts = cart?.cart_items;
  const avaliableProducts = basketProducts.filter((el) => el.is_available);
  const unavaliableProducts = basketProducts.filter((el) => !el.is_available);

  const favoriteProducts = favorites;

  const [isToastVisible, setIsToastVisible] = useState(false);

  const onCleanBasket = () => clearCart();

  if (isLoading) return <p>Загрузка...</p>;

  if (isSuccess && (!basketProducts || basketProducts.length === 0))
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
            <UndoToast />
            <FavoritesList title='Товары в избранном' />
          </div>
        )}
      </>
    );

  return (
    <>
      {similarById && (
        <SimilarProducts
          isOpen={!!similarById}
          categoryId={similarById}
          productId={similarProductId!}
          onClose={() => setSimilarById(null)}
        />
      )}

      <section className={styles.basketPageSection}>
        <div className={styles.basketListGroups}>
          {avaliableProducts && (
            <CartItemsListUI
              items={avaliableProducts}
              variant={'availableItems'}
              onClick={() => setIsToastVisible(true)}
              setSimilarById={setSimilarById}
              setSimilarProductId={setSimilarProductId}
            />
          )}

          {unavaliableProducts && (
            <CartItemsListUI
              items={unavaliableProducts}
              variant={'unavailableItems'}
              setSimilarById={setSimilarById}
              setSimilarProductId={setSimilarProductId}
            />
          )}
        </div>

        {avaliableProducts.length > 0 && <CartSummary />}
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
