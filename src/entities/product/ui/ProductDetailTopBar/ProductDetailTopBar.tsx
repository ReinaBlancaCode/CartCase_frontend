import { Link } from 'react-router-dom';

import { ShareHoverIcon, ShareIcon } from '@/shared/assets/icons';
import { ROUTES } from '@/shared/config';
import { CustomButton } from '@/shared/ui/button';

import styles from './ProductDetailTopBar.module.scss';
import { type ProductDetailTopBarProps } from './ProductDetailTopBar.props';

export const ProductDetailTopBar = ({ product, actions }: ProductDetailTopBarProps) => {
  return (
    <div className={styles.productDetailTopBar}>
      <div className={styles.breadcrumbs}>
        <Link className={styles.crumb} to='/'>
          главная
        </Link>

        {product.breadcrumbs.map(({ slug, id }) => (
          <Link className={styles.crumb} to={`${ROUTES.catalog}?category_id=${id}`} key={id}>
            {slug}
          </Link>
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
