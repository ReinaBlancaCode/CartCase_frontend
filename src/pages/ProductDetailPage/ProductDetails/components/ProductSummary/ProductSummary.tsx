import IconStarRating from '@assets/icons/icon-star-raiting.svg?react';
import { ProductSummaryProps } from './ProductSummary.props';
import { ProductHeader } from '../ProductHeader/ProductHeader';
import { ProductPrice } from '../ProductPrice/ProductPrice';
import styles from './ProductSummary.module.scss';

export const ProductSummary = ({ product, showHeader = true, showPrice }: ProductSummaryProps) => {
  const { rating, reviews_count, stock, price, old_price } = product;

  return (
    <div className={styles.productSummary}>
      {showHeader && <ProductHeader product={product} />}
      <div className={styles.productSummaryMeta}>
        <div className={styles.pricingAndRating}>
          {showPrice && <ProductPrice price={price} oldPrice={old_price ?? undefined} />}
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
