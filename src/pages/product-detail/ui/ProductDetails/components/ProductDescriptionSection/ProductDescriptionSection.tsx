import { clsx } from 'clsx';
import { ProductHeader } from '../ProductHeader/ProductHeader';
import { ProductDescriptionSectionProps } from './ProductDescriptionSection.props';
import styles from './ProductDescriptionSection.module.scss';

export const ProductDescriptionSection = ({
  title,
  product,
  showShortDescription,
}: ProductDescriptionSectionProps) => {
  const { manufacturer_country, article, description } = product;

  return (
    <div className={clsx(styles.productDescription)} aria-label='Описание товара'>
      <div className={styles.sectionHeader}>
        {title && <h3 className={styles.sectionTitle}>{title}</h3>}
        {showShortDescription && <ProductHeader product={product} showTitle={false} />}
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
