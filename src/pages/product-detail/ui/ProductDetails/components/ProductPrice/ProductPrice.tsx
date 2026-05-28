import { ProductPriceProps } from './ProductPrice.props';
import styles from './ProductPrice.module.scss';

export const ProductPrice = ({ price, oldPrice, isOutOfStock }: ProductPriceProps) => {
  return !isOutOfStock ? (
    <div className={styles.productPrice}>
      <span className={styles.price}>{price.toLocaleString()}₽</span>
      {oldPrice && <span className={styles.oldPrice}>{oldPrice.toLocaleString()}₽</span>}
    </div>
  ) : (
    <span className={styles.outOfStock}>Нет в наличии</span>
  );
};
