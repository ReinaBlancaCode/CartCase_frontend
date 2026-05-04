import { Product } from '@/types/product';
import { ProductCard } from '../ProductCard/ProductCard';
import styles from './ProductGrid.module.scss';
import clsx from 'clsx';

export interface productGridProps {
  productsData: Product[];
  isFiltersOpen?: boolean;
  handleUndoRemove?: (productId: number) => void;
}

export const ProductGrid = ({
  productsData,
  isFiltersOpen,
  handleUndoRemove,
}: productGridProps) => {
  return (
    <ul className={clsx(styles.productGrid, isFiltersOpen && styles['productGrid--filtersOpen'])}>
      {productsData.map((product) => (
        <li key={product.id} className={styles.productGrid__item}>
          <ProductCard
            product={product}
            isFiltersOpen={isFiltersOpen}
            handleUndoRemove={handleUndoRemove}
          />
        </li>
      ))}
    </ul>
  );
};
