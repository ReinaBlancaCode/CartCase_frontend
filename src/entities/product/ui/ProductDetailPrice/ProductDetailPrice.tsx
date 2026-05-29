import { ProductDetailPriceProps } from './ProductDetailPrice.props';
import styles from './ProductDetailPrice.module.scss';

export const ProductDetailPrice = ({ price, oldPrice, isOutOfStock }: ProductDetailPriceProps) => {
  return !isOutOfStock ? (
    <div className={styles.productDetailPrice}>
      <span className={styles.price}>{price.toLocaleString()}₽</span>
      {oldPrice && <span className={styles.oldPrice}>{oldPrice.toLocaleString()}₽</span>}
    </div>
  ) : (
    <span className={styles.outOfStock}>Нет в наличии</span>
  );
};
