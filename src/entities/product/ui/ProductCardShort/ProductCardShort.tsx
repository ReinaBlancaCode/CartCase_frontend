import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { useCallback, useEffect, useState } from 'react';
import { useCountActions } from '@/shared/lib/hooks/useCountActions';
import { handleResize } from '@/shared/lib/utils/handleResize';
import { type TScreenType } from '@/shared/types';
import { CustomButton } from '@/shared/ui/button';
import { Counter } from '@/shared/ui/counter';
import { DeleteButton } from '@/shared/ui/delete-button';
import { LikeButton } from '@/shared/ui/like-button';
import styles from './productCardShort.module.scss';
import { CartItem } from '@/entities/cart/model/types';

import { useAddFavorite } from '@/features/favorite-actions/model/useAddFavorite';
import { useDeleteFavorite } from '@/features/favorite-actions/model/useDeleteFavorite';
import { DiscountBadge } from '@/shared/ui/discount-badge';
import { useCart } from '@/entities/cart/api/useCart';

export interface ProductCardShortProps {
  product: CartItem;
  className?: string;
  style?: React.CSSProperties;
  onClick: () => void;
}

export const ProductCardShort = ({ product, onClick }: ProductCardShortProps) => {
  const { cart, removeItem } = useCart();
  const { addFavoriteMutate, isFavorite } = useAddFavorite(product.product_id);
  const { deleteFavoriteMutate } = useDeleteFavorite(product.product_id);

  const [screenOption, setScreenOption] = useState<TScreenType>(() => handleResize());

  const basketProducts = cart.cart_items;
  const currentProduct = basketProducts.find((el) => el.product_id === product.product_id);
  const currentTotalPrice = currentProduct?.line_total.toLocaleString() + '₽';
  const currentOldPrice =
    currentProduct?.old_price &&
    (currentProduct.old_price * currentProduct.quantity).toLocaleString() + '₽';

  const productId = product.product_id;
  const isOutOfStock = product.stock === 0;

  const isDesktop = screenOption === 'desktop';
  const isTablet = screenOption === 'tablet';
  const isMobile = screenOption === 'mobile';
  const showMobileLike = screenOption !== 'desktop';
  const showDesktopButtons = isDesktop;
  const showTabletCart = !isOutOfStock && (isTablet || isMobile);
  const showCartStatus = isOutOfStock || (!isOutOfStock && isDesktop);

  const toggleLike = () => {
    if (isFavorite) addFavoriteMutate();
    deleteFavoriteMutate();
  };

  const { onDecrement, onIncrement } = useCountActions(productId);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent, action: 'increment' | 'decrement') => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (action === 'increment') {
          onIncrement();
        } else {
          onDecrement();
        }
      }
    },
    [onIncrement, onDecrement]
  );

  useEffect(() => {
    const updateScreen = () => {
      const newScreenSize = handleResize();
      setScreenOption(newScreenSize);
    };

    updateScreen();
    window.addEventListener('resize', updateScreen);

    return () => {
      window.removeEventListener('resize', updateScreen);
    };
  }, []);

  return (
    <div className={clsx(styles.productCard, isOutOfStock && styles.outOfStock)}>
      <div className={styles.productCardWrapper}>
        <Link className={styles.productCardImage} to={`/${productId}`}>
          <img src={product.image} alt={product.name} />

          {!isOutOfStock && product.has_discount && (
            <DiscountBadge
              discountPercent={product.discount_percent}
              className={styles.productCardDiscount}
            />
          )}

          {isOutOfStock && <div className={styles.outOfStockOverlay} />}

          {showMobileLike && (
            <LikeButton
              isLiked={isFavorite !== undefined && isFavorite}
              onClick={toggleLike}
              className={clsx(
                styles.productCardIconButton,
                isFavorite && styles.isFavorite,
                isOutOfStock && styles.outOfStock,
                styles.aboveImg
              )}
            />
          )}
        </Link>

        <div className={styles.productCardContent}>
          <div className={styles.productCardInfo}>
            <div className={clsx(styles.productCardInfoMain, isOutOfStock && styles.outOfStock)}>
              <Link to={`/product/${productId}`} className={styles.productCardDescription}>
                <h2
                  className={clsx(styles.productCardTitle, { [styles.isOutOfStock]: isOutOfStock })}
                  title={product.name}
                >
                  {product.name}
                </h2>
                {/**дб категория/подкатегория вместо product.name */}
                <p className={styles.productCardType}>{product.name}</p>
              </Link>

              {!isOutOfStock && (
                <div className={styles.productCardPrice}>
                  <span className={styles.priceNew}>{currentTotalPrice}</span>
                  {currentOldPrice && <span className={styles.priceOld}>{currentOldPrice}</span>}
                </div>
              )}

              {showCartStatus && (
                <div className={styles.productCartStatus}>
                  <CustomButton
                    element={!isOutOfStock ? 'counter' : 'link'}
                    disabled={false}
                    aria-disabled={isOutOfStock}
                    aria-label='Смотреть похожие товары'
                    className={clsx(styles.productCardButton, isOutOfStock && styles.outOfStock)}
                    onClick={isOutOfStock ? onClick : undefined}
                  >
                    {isOutOfStock ? (
                      <Link to={'/similar'}>{isDesktop ? 'Смотреть похожие' : 'Похожие'}</Link>
                    ) : (
                      currentProduct && (
                        <Counter
                          value={currentProduct.quantity}
                          maxValue={currentProduct.stock}
                          onIncrement={onIncrement}
                          onDecrement={onDecrement}
                          handleKeyDownIncrement={(e) => handleKeyDown(e, 'increment')}
                          handleKeyDownDecrement={(e) => handleKeyDown(e, 'decrement')}
                        />
                      )
                    )}
                  </CustomButton>

                  {!isOutOfStock && currentProduct && currentProduct.quantity > 1 && (
                    <span className={styles.currentPrice}>
                      {`${currentProduct.unit_price.toLocaleString()}₽ / ед`}
                    </span>
                  )}

                  {isOutOfStock && (isTablet || isMobile) && (
                    <DeleteButton
                      className={clsx(styles.productCardIconButton, styles.deleteButton)}
                      onClick={() => removeItem(productId)}
                    />
                  )}
                </div>
              )}
            </div>
            {product.stock === 1 && (
              <span className={styles.productCardWarningMessage}>Осталась 1 шт</span>
            )}
          </div>

          {showDesktopButtons && (
            <div className={styles.productCardIconButtons}>
              <LikeButton
                isLiked={isFavorite ? true : false}
                onClick={toggleLike}
                className={clsx(styles.productCardIconButton, isOutOfStock && styles.outOfStock)}
              />
              <DeleteButton
                className={clsx(styles.productCardIconButton)}
                onClick={() => removeItem(productId)}
              />
            </div>
          )}
        </div>
      </div>

      {showTabletCart && (
        <div className={styles.productCartStatusWrapper}>
          <div className={styles.productCartStatus}>
            <CustomButton
              disabled={isOutOfStock}
              aria-disabled={isOutOfStock}
              aria-lable='Смотреть похожие товары'
              className={clsx(styles.productCardButton, isOutOfStock && styles.outOfStock)}
              onClick={isOutOfStock ? onClick : undefined}
            >
              {currentProduct && currentProduct.quantity > 1 && (
                <Counter
                  value={currentProduct.quantity}
                  maxValue={currentProduct.stock}
                  onIncrement={onIncrement}
                  onDecrement={onDecrement}
                  handleKeyDownIncrement={(e) => handleKeyDown(e, 'increment')}
                  handleKeyDownDecrement={(e) => handleKeyDown(e, 'decrement')}
                />
              )}
            </CustomButton>
            {currentProduct && currentProduct.quantity > 1 && (
              <span className={styles.currentPrice}>
                {`${product.unit_price.toLocaleString()}₽ / ед`}
              </span>
            )}
            <DeleteButton
              className={clsx(styles.productCardIconButton, styles.deleteButton)}
              onClick={() => removeItem(productId)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
