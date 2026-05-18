import { type JSX } from 'react';
import { useMediaQuery } from '@/utils/hooks';
import {
  ProductDescriptionSection,
  ProductGallery,
  ProductHeader,
  ProductPurchasePanel,
  ProductSummary,
} from './components';
import { ProductDetailsProps } from './ProductDetails.props';
import styles from './ProductDetails.module.scss';
import clsx from 'clsx';

export const ProductDetails = ({ product }: ProductDetailsProps) => {
  const viewport = useMediaQuery();

  const contentByViewport = (): JSX.Element => {
    switch (viewport) {
      case 'mobile':
        return (
          <>
            <div>
              <ProductHeader product={product} showDescription={false} />
              <ProductGallery product={product} />
            </div>
            <ProductSummary product={product} showHeader={false} showPrice />
            <ProductDescriptionSection title='Описание' product={product} showShortDescription />
            <ProductPurchasePanel product={product} variant='sticky' />
          </>
        );
      case 'tablet':
        return (
          <>
            <div className={styles.productMedia}>
              <ProductGallery product={product} />
              <ProductDescriptionSection title='Описание' product={product} />
            </div>
            <div className={styles.productSidebar}>
              <ProductSummary product={product} />
              <ProductPurchasePanel product={product} />
            </div>
          </>
        );

      default:
        return (
          <>
            <ProductGallery product={product} />
            <div className={styles.productInfoColumn}>
              <ProductSummary product={product} />
              <ProductDescriptionSection product={product} />
            </div>
            <ProductPurchasePanel product={product} />
          </>
        );
    }
  };

  return (
    <div
      className={clsx(styles.productDetailsWrapper, { [styles.outOfStock]: product.stock === 0 })}
    >
      {contentByViewport()}
    </div>
  );
};
