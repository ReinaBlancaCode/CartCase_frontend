import { ModalUI } from '@/shared/ui/modal';
import { SimilarProductsProps } from './SimilarProducts.props';
import { ProductCard, useSimilarProductsQuery } from '@/entities/product';
import styles from './SimilarProducts.module.scss';

export const SimilarProducts = ({ isOpen, category_id, onClose }: SimilarProductsProps) => {
  const { similarProducts } = useSimilarProductsQuery(category_id);

  const slicedProducts = similarProducts?.slice(0, 6);

  if (!isOpen) return null;

  return (
    <ModalUI variant='cardList' isOpen={isOpen} onClose={onClose}>
      <h2 className={styles.similarProductsTitle}>Похожие товары</h2>
      <ul className={styles.similarProductsList}>
        {slicedProducts?.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </ModalUI>
  );
};
