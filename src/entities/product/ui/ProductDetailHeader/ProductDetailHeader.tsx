import { ProductDetailHeaderProps } from './ProductDetailHeader.props';
import styles from './ProductDetailHeader.module.scss';

export const ProductDetailHeader = ({
  product,
  showTitle = true,
  showDescription = true,
}: ProductDetailHeaderProps) => {
  const { name, short_description } = product;

  return (
    <div>
      {showTitle && <h1 className={styles.productDetailHeaderName}>{name}</h1>}
      {showDescription && (
        <p className={styles.productDetailHeaderDescription}>{short_description}</p>
      )}
    </div>
  );
};
