import { FavoriteToggle } from '@/features/favorite-actions';

import { ProductCard, useSimilarProductsQuery } from '@/entities/product';

import { ModalUI } from '@/shared/ui/modal';

import styles from './SimilarProducts.module.scss';
import { type SimilarProductsProps } from './SimilarProducts.props';

export const SimilarProducts = ({
  isOpen,
  categoryId,
  productId,
  onClose,
}: SimilarProductsProps) => {
  const { similarProducts } = useSimilarProductsQuery(categoryId);

  const slicedProducts = similarProducts?.slice(0, 6).filter((product) => product.id !== productId);

  if (!isOpen) return null;

  return (
    <ModalUI variant='cardList' isOpen={isOpen} onClose={onClose}>
      <h2 className={styles.similarProductsTitle}>Похожие товары</h2>
      <ul className={styles.similarProductsList}>
        {slicedProducts?.map((product) => (
          <li key={product.id}>
            <ProductCard
              product={product}
              renderActions={() => (
                <FavoriteToggle productId={product.id} isFavorite={product.is_favorite} />
              )}
            />
          </li>
        ))}
      </ul>
    </ModalUI>
  );
};
