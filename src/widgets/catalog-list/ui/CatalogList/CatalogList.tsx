import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

import { FavoriteToggle } from '@/features/favorite-actions';

import { type ProductCardType, ProductGrid, useProductsQuery } from '@/entities/product';

import styles from './CatalogList.module.scss';

export const CatalogList = () => {
  const [searchParams] = useSearchParams();
  const { products, isPending, isError, error, refetch } = useProductsQuery(
    searchParams.toString()
  );

  const renderActions = useCallback(
    (product: ProductCardType) => (
      <FavoriteToggle productId={product.id} isFavorite={product.is_favorite} />
    ),
    []
  );

  if (isPending) {
    return <div>Загрузка...</div>; /* Временный лоадер, пока нет ui-компонента лоадера */
  }

  if (isError) {
    // Временный блок для отображения ошибки, пока нет ui-компонента для ошибок
    return (
      <div>
        <span>{error?.message}</span>
        <button onClick={() => void refetch()}>Повторить попытку</button>
      </div>
    );
  }

  return (
    <>
      <div className={` ${styles['catalogLayout--open']}`}>
        <ProductGrid productsData={products ?? []} renderActions={renderActions} />
      </div>
    </>
  );
};
