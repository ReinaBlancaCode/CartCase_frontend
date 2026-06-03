import { type JSX } from 'react';

import clsx from 'clsx';

import { FavoriteToggle } from '@/features/favorite-actions';

import {
  ProductDetailDescription,
  ProductDetailGallery,
  ProductDetailHeader,
  ProductDetailPurchasePanel,
  ProductDetailSummary,
  ProductDetailTopBar,
  useProductDetailQuery,
} from '@/entities/product';

import { useMediaQuery } from '@/shared/lib';

import styles from './ProductDetails.module.scss';

export const ProductDetails = () => {
  const { product, isPending, isError, error, refetch } = useProductDetailQuery();
  const viewport = useMediaQuery();

  if (isPending) {
    return <div>Загрузка...</div>;
  }

  if (isError) {
    // Временный блок для отображения ошибки, пока нет ui-компонента для ошибок
    return (
      <div>
        <span>{error?.message}</span>
        <button onClick={() => void refetch()}>Повторить попытку</button>
      </div>
    );
  }

  if (!product) {
    return <div>Товар не найден</div>;
  }

  const contentByViewport = (): JSX.Element => {
    switch (viewport) {
      case 'mobile':
        return (
          <>
            <div>
              <ProductDetailHeader product={product} showDescription={false} />
              <ProductDetailGallery
                product={product}
                favoriteToggle={
                  <FavoriteToggle
                    className={styles.toggleFavoriteGallery}
                    productId={product.id}
                    isFavorite={product.is_favorite}
                    width={32}
                    height={32}
                  />
                }
              />
            </div>
            <ProductDetailSummary product={product} showHeader={false} showPrice />
            <ProductDetailDescription title='Описание' product={product} showShortDescription />
            <ProductDetailPurchasePanel product={product} variant='sticky' />
          </>
        );
      case 'tablet':
        return (
          <>
            <div className={styles.productMedia}>
              <ProductDetailGallery product={product} />
              <ProductDetailDescription title='Описание' product={product} />
            </div>
            <div className={styles.productSidebar}>
              <ProductDetailSummary product={product} />
              <ProductDetailPurchasePanel product={product} />
            </div>
          </>
        );

      default:
        return (
          <>
            <ProductDetailGallery product={product} />
            <div className={styles.productInfoColumn}>
              <ProductDetailSummary product={product} />
              <ProductDetailDescription product={product} />
            </div>
            <ProductDetailPurchasePanel product={product} />
          </>
        );
    }
  };

  return (
    <>
      <ProductDetailTopBar
        product={product}
        actions={
          <FavoriteToggle
            className={styles.toggleFavoriteTopBar}
            productId={product.id}
            isFavorite={product.is_favorite}
            width={32}
            height={32}
          />
        }
      />
      <div
        className={clsx(styles.productDetailsWrapper, { [styles.outOfStock]: product.stock === 0 })}
      >
        {contentByViewport()}
      </div>
    </>
  );
};
