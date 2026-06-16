import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

import clsx from 'clsx';

import { FavoriteToggle } from '@/features/favorite-actions';

import { type ProductCardType, ProductGrid, useProductsQuery } from '@/entities/product';

import styles from './CatalogList.module.scss';
import { type CatalogListProps } from './CatalogList.props';

export const CatalogList = ({ isFiltersOpen }: CatalogListProps) => {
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
    <div
      className={clsx(styles.catalogLayout, {
        [styles['catalogLayout--open']]: isFiltersOpen,
      })}
    >
      {products && products?.length > 1 ? (
        <ProductGrid
          productsData={products}
          renderActions={renderActions}
          isFiltersOpen={isFiltersOpen}
        />
      ) : (
        <span>Товары не найдены</span>
      )}
    </div>
  );
};
