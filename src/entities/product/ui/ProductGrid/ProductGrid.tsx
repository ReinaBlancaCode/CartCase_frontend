import clsx from 'clsx';
import { type ProductCard as ProductCardType, type ProductCardList } from '../../model/types';
import { ProductCard } from '../ProductCard/ProductCard';
import styles from './ProductGrid.module.scss';
import { memo } from 'react';

export interface productGridProps {
  productsData: ProductCardList;
  isFiltersOpen?: boolean;
  renderActions?: (product: ProductCardType) => React.ReactNode;
}

export const ProductGrid = memo(
  ({ productsData, isFiltersOpen, renderActions }: productGridProps) => {
    return (
      <ul className={clsx(styles.productGrid, isFiltersOpen && styles['productGrid--filtersOpen'])}>
        {productsData.map((product) => (
          <li key={product.id} className={styles.productGrid__item}>
            <ProductCard
              product={product}
              isFiltersOpen={isFiltersOpen}
              renderActions={renderActions}
            />
          </li>
        ))}
      </ul>
    );
  }
);
