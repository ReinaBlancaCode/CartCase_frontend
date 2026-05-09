import { ProductImageCarousel } from './components/ProductGalleryCarousel/ProductImageCarousel';
import styles from './ProductDetails.module.scss';

export const ProductDetails = () => {

  

  return (
    <div className={styles.productDetailsWrapper}>
      <ProductImageCarousel
        images={[
          'https://placehold.co/401x560',
          'https://placehold.co/402x560',
          'https://placehold.co/403x560',
          'https://placehold.co/400x560',
          'https://placehold.co/400x560',
        ]}
        productName="Товар"
        discountPercent={60}
      />
      <div className={styles.productSummary}>

      </div>
    </div>
  );
};
