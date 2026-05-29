import { IconStarRating } from '@/shared/assets/icons';
import { ProductDetailPrice } from '../ProductDetailPrice/ProductDetailPrice';
import { ProductDetailHeader } from '../ProductDetailHeader/ProductDetailHeader';
import { ProductDetailSummaryProps } from './ProductDetailSummary.props';
import styles from './ProductDetailSummary.module.scss';

export const ProductDetailSummary = ({
  product,
  showHeader = true,
  showPrice,
}: ProductDetailSummaryProps) => {
  const { rating, reviews_count, stock, price, old_price } = product;

  return (
    <div className={styles.productDetailSummary}>
      {showHeader && <ProductDetailHeader product={product} />}
      <div className={styles.productDetailSummaryMeta}>
        <div className={styles.pricingAndRating}>
          {showPrice && <ProductDetailPrice price={price} oldPrice={old_price ?? undefined} />}
          <div className={styles.rating}>
            <IconStarRating width={24} height={24} />
            <span className={styles.ratingValue}>{rating ?? 0}</span>
          </div>
          <span className={styles.reviewsCount}>{reviews_count ?? 0} оценок</span>
        </div>
        <span className={styles.stockCount}>{stock} в наличии</span>
      </div>
    </div>
  );
};
