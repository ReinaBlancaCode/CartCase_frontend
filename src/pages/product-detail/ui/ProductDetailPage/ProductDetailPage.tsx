import { ProductDetails } from '@/widgets/product-details';
import styles from './ProductDetailPage.module.scss';

export const ProductDetailPage = () => {
  return (
    <article className={styles.productDetailPage} aria-busy={false} aria-live='polite'>
      <ProductDetails />
    </article>
  );
};
