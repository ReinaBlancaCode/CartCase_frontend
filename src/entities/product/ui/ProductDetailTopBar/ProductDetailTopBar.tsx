import { ShareHoverIcon, ShareIcon } from '@/shared/assets/icons';
import { CustomButton } from '@/shared/ui/button';
import styles from './ProductDetailTopBar.module.scss';
import { ProductDetailTopBarProps } from './ProductDetailTopBar.props';

export const ProductDetailTopBar = ({ product, actions }: ProductDetailTopBarProps) => {
  return (
    <div className={styles.productDetailTopBar}>
      <div className={styles.breadcrumbs}>
        <span className={styles.crumb}>главная</span>

        {product.breadcrumbs.map(({ slug }) => (
          <span className={styles.crumb} key={slug}>
            {slug}
          </span>
        ))}
      </div>
      <div className={styles.actions}>
        {actions}
        <CustomButton className={styles.shareButton}>
          <ShareIcon className={styles.shareIcon} width={32} height={32} />
          <ShareHoverIcon className={styles.shareIconHover} width={32} height={32} />
        </CustomButton>
      </div>
    </div>
  );
};
