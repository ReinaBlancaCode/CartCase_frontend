import { useMediaQuery } from '@/utils/hooks';
import clsx from 'clsx';
import {
  ProductDescriptionSection,
  ProductGallery,
  ProductHeader,
  ProductPurchasePanel,
  ProductSummary,
} from './components';
import { ProductDetailsProps } from './ProductDetails.props';
import styles from './ProductDetails.module.scss';

export const ProductDetails = ({ product }: ProductDetailsProps) => {
  const viewport = useMediaQuery();

  return (
    <div
      className={clsx(styles.productDetailsWrapper, { [styles.outOfStock]: product.stock === 0 })}
    >
      {/* Мобилка */}
      {viewport === 'mobile' && (
        <>
          <div>
            <ProductHeader product={product} showDescription={false} />
            <ProductGallery product={product} />
          </div>
          <ProductSummary product={product} showHeader={false} showPrice />
          <ProductDescriptionSection title='Описание' product={product} showShortDescription />
          <ProductPurchasePanel product={product} variant='sticky' />
        </>
      )}

      {/* Планшет */}
      {viewport === 'tablet' && (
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
      )}

      {/* Десктоп */}
      {viewport === 'desktop' && (
        <>
          <ProductGallery product={product} />
          <div className={styles.productInfoColumn}>
            <ProductSummary product={product} />
            <ProductDescriptionSection product={product} />
          </div>
          <ProductPurchasePanel product={product} />
        </>
      )}
    </div>
  );
};
