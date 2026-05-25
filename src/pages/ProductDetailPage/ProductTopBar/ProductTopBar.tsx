import ShareIcon from '@assets/icons/icon-share-default.svg?react';
import ShareHoverIcon from '@assets/icons/icon-share-hover.svg?react';
import { CustomButton } from '@/components/ui/button';
import { FavoriteToggle } from '@/components/FavoriteToggle';
import { ProductTopBarProps } from './ProductTopBar.props';
import styles from './ProductTopBar.module.scss';

export const ProductTopBar = ({ product }: ProductTopBarProps) => {
  const { breadcrumbs, id, is_favorite } = product;

  return (
    <div className={styles.topBar}>
      <div className={styles.breadcrumbs}>
        <span className={styles.crumb}>главная</span>

        {breadcrumbs.map(({ slug }) => (
          <span className={styles.crumb} key={slug}>
            {slug}
          </span>
        ))}
      </div>
      <div className={styles.actions}>
        <FavoriteToggle
          className={styles.toggleFaforiteButton}
          productId={id}
          isFavorite={is_favorite}
          width={32}
          height={32}
        />
        <CustomButton className={styles.shareButton}>
          <ShareIcon className={styles.shareIcon} width={32} height={32} />
          <ShareHoverIcon className={styles.shareIconHover} width={32} height={32} />
        </CustomButton>
      </div>
    </div>
  );
};
