import { useCallback, useState } from 'react';
import clsx from 'clsx';
import { ProductCard, ProductGrid, useProductsQuery } from '@/entities/product';
import { FavoriteToggle } from '@/features/favorite-actions';
import { Filters, FiltersButton } from '@/features/catalog-filters';
import styles from './CatalogList.module.scss';

export const CatalogList = () => {
  const { products, isPending, isError, error, refetch } = useProductsQuery();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const toggleFilters = () => {
    setIsFiltersOpen(!isFiltersOpen);
  };

  const renderActions = useCallback(
    (product: ProductCard) => (
      <FavoriteToggle productId={product.id} isFavorite={product.is_favorite} />
    ),
    []
  );

  if (isPending) {
    return <div>Загрузка...</div>;
  }

  if (isError) {
    // Временный блок для отображения ошибки, пока нет ui-компонента для ошибок
    return (
      <div>
        <span>{error?.message}</span>
        <button onClick={() => refetch()}>Повторить попытку</button>
      </div>
    );
  }

  return (
    <>
      <FiltersButton isOpen={isFiltersOpen} onClick={toggleFilters} />

      <div
        className={clsx(styles.catalogLayout, {
          [styles['catalogLayout--open']]: isFiltersOpen,
        })}
      >
        <aside
          className={clsx(styles.filtersSidebar, {
            [styles['filtersSidebar--open']]: isFiltersOpen,
          })}
        >
          <Filters />
        </aside>

        <ProductGrid
          productsData={products ?? []}
          isFiltersOpen={isFiltersOpen}
          renderActions={renderActions}
        />
      </div>
    </>
  );
};
