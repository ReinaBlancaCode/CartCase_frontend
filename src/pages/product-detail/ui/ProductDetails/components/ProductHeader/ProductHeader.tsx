import { ProductHeaderProps } from './ProductHeader.props';
import styles from './ProductHeader.module.scss';

export const ProductHeader = ({
  product,
  showTitle = true,
  showDescription = true,
}: ProductHeaderProps) => {
  const { name, short_description } = product;
  return (
    <div>
      {showTitle && <h1 className={styles.productName}>{name}</h1>}
      {showDescription && <p className={styles.shortDescription}>{short_description}</p>}
    </div>
  );
};
