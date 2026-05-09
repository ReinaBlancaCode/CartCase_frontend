import { useMediaQuery } from '@/utils/hooks';
import { ProductImageCarousel } from './components/ProductGalleryCarousel/ProductImageCarousel';
// import { ProductInfo } from './components/ProductInfo/ProductInfo';
import styles from './ProductDetails.module.scss';

export const ProductDetails = () => {
  
  const isMobile = useMediaQuery() === 'mobile';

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
      <div className={styles.productSummary}>{/* <ProductInfo/> */}</div>
    </div>
  );
};
