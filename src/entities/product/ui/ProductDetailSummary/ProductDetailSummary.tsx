import clsx from 'clsx';

import { IconStarRating } from '@/shared/assets/icons';

import { ProductDetailHeader } from '../ProductDetailHeader/ProductDetailHeader';
import { ProductDetailPrice } from '../ProductDetailPrice/ProductDetailPrice';
import styles from './ProductDetailSummary.module.scss';
import { type ProductDetailSummaryProps } from './ProductDetailSummary.props';

export const ProductDetailSummary = ({
  product,
  showHeader = true,
  showPrice,
}: ProductDetailSummaryProps) => {
  const { rating, reviews_count, stock, price, old_price } = product;

  const isOutOfStock = stock === 0;

  return (
    <div className={clsx(styles.productDetailSummary, { [styles.outOfStock]: isOutOfStock })}>
      {showHeader && <ProductDetailHeader product={product} />}
      <div className={styles.productDetailSummaryMeta}>
        <div className={styles.pricingAndRating}>
          {showPrice && (
            <ProductDetailPrice
              price={price}
              oldPrice={old_price ?? undefined}
              isOutOfStock={isOutOfStock}
            />
          )}
          <div className={styles.rating}>
            <IconStarRating className={styles.iconStar} width={24} height={24} />
            <span className={styles.ratingValue}>{rating ?? 0}</span>
          </div>
          <span className={styles.reviewsCount}>{reviews_count ?? 0} оценок</span>
        </div>
        <span className={styles.stockCount}>{stock} в наличии</span>
      </div>
    </div>
  );
};
