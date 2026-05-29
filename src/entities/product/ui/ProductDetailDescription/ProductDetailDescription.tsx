import { clsx } from 'clsx';
import { ProductDetailHeader } from '../ProductDetailHeader/ProductDetailHeader';
import { ProductDetailDescriptionProps } from './ProductDetailDescription.props';
import styles from './ProductDetailDescription.module.scss';

export const ProductDetailDescription = ({
  title,
  product,
  showShortDescription,
}: ProductDetailDescriptionProps) => {
  const { manufacturer_country, article, description } = product;

  return (
    <div className={clsx(styles.productDescription)} aria-label='Описание товара'>
      <div className={styles.sectionHeader}>
        {title && <h3 className={styles.sectionTitle}>{title}</h3>}
        {showShortDescription && <ProductDetailHeader product={product} showTitle={false} />}
      </div>
      <div className={styles.metaRow}>
        <span className={styles.metaLabel}>Страна производитель</span>
        <span className={styles.metaValue}>{manufacturer_country}</span>
      </div>
      <div className={styles.metaRow}>
        <span className={styles.metaLabel}>Артикул</span>
        <span className={styles.metaValue}>{article}</span>
      </div>
      <p className={styles.productDescriptionText}>{description}</p>
    </div>
  );
};
