import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { ProductGrid } from '@/components/Products/ProductGrid';
import { useProductsState } from '@/store/useProductsState';
import { EmptyState } from '@/components/EmptyState';
import styles from './FavoritesPage.module.scss';
import { FavoriteRemovedToast } from './FavoriteRemovedToast/FavoriteRemovedToast';
import { useLocation } from 'react-router';

const FavoritesPage = () => {
  const [lastRemovedProduct, setLastRemovedProduct] = useState<number | null>(null);

  const favoriteProducts = useProductsState((state) => state.favorites);

  const hasProducts = favoriteProducts.length > 0;

  const location = useLocation();
  const isInBasket = location.pathname.includes('basket');

  useEffect(() => {
    if (lastRemovedProduct === null) return;

    const closeToastTimer = setTimeout(() => {
      setLastRemovedProduct(null);
    }, 3500);

    return () => {
      clearTimeout(closeToastTimer);
    };
  }, [lastRemovedProduct]);

  // Показываем undo-тост после удаления из избранного
  const handleFavoriteRemoved = (productId: number) => {
    setLastRemovedProduct(productId);
  };

  const toastVisible = lastRemovedProduct !== null;

  const emptyVisible = !hasProducts && !toastVisible;

  return (
    <>
      {toastVisible && (
        <FavoriteRemovedToast
          productId={lastRemovedProduct}
          setLastRemovedProduct={setLastRemovedProduct}
        />
      )}

      <div className={clsx(styles.favoritesSection, { [styles.empty]: emptyVisible })}>
        <h1 className={styles.title}>{isInBasket ? 'Товары в избранном' : 'Избранное'}</h1>

        {!isInBasket && emptyVisible && (
          <EmptyState
            title="В избранном пока пусто"
            text="Добавляйте товары, чтобы не потерять понравившиеся"
            btnText="Начать покупки"
          />
        )}

        {hasProducts && (
          <ProductGrid productsData={favoriteProducts} handleUndoRemove={handleFavoriteRemoved} />
        )}
      </div>
    </>
  );
};

export default FavoritesPage;
