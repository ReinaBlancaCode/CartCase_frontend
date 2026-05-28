import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { useCountActions } from '@/shared/lib/hooks/useCountActions';
import { handleResize } from '@/shared/lib/utils/handleResize';
import { type TScreenType } from '@/shared/types';
import { CustomButton } from '@/shared/ui/button';
import { Counter } from '@/shared/ui/counter';
import { DeleteButton } from '@/shared/ui/delete-button';
import { LikeButton } from '@/shared/ui/like-button';
import { useBasketState } from '@/store/useBasketState';
import { type ProductCard } from '../../model/types';
import styles from './productCardShort.module.scss';

export interface ProductCardShortProps {
  product: ProductCard;
  isLiked?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick: () => void;
}

export const ProductCardShort = ({ product, isLiked, onClick }: ProductCardShortProps) => {
  const [isFavorite, setIsFavorite] = useState(isLiked);
  const [screenOption, setScreenOption] = useState<TScreenType>(() => handleResize());

  const isOutOfStock = product.stock === 0;
  const isDesktop = screenOption === 'desktop';
  const isTablet = screenOption === 'tablet';
  const isMobile = screenOption === 'mobile';
  const showMobileLike = screenOption !== 'desktop';
  const showDesktopButtons = isDesktop;
  const showTabletCart = !isOutOfStock && (isTablet || isMobile);
  const showCartStatus = isOutOfStock || (!isOutOfStock && isDesktop);

  const toggleLike = useCallback(() => {
    setIsFavorite((prev) => !prev);
  }, []);

  const { onDecrement, onIncrement, currentValue } = useCountActions(product.id);
  const handleProductDelete = useBasketState((state) => state.removeFromBasket);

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
  console.log(product.has_discount);

  return (
    <div className={clsx(styles.productCard, isOutOfStock && styles.outOfStock)}>
      <div className={styles.productCardWrapper}>
        <Link className={styles.productCardImage} to={`/${product.id}`}>
          <img src={product.image} alt={product.name} />

          {!isOutOfStock && product.has_discount && (
            <div className={styles.productCardDiscount}>
              <span className={styles.productCardDiscountText}>{product.discount_percent}%</span>
            </div>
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
              <Link to={`/product/${product.id}`} className={styles.productCardDescription}>
                <h2
                  className={clsx(styles.productCardTitle, { [styles.isOutOfStock]: isOutOfStock })}
                  title={product.name}
                >
                  {product.name}
                </h2>
                <p className={styles.productCardType}>{product.category_id}</p>
              </Link>

              {!isOutOfStock && (
                <div className={styles.productCardPrice}>
                  <span className={styles.priceNew}>
                    {(product.price * currentValue).toLocaleString() + '₽'}
                  </span>
                  {product.old_price && (
                    <span className={styles.priceOld}>
                      {(product.old_price * currentValue).toLocaleString() + '₽'}
                    </span>
                  )}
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
                      <Counter
                        value={currentValue}
                        maxValue={product.stock}
                        onIncrement={onIncrement}
                        onDecrement={onDecrement}
                        handleKeyDownIncrement={(e) => handleKeyDown(e, 'increment')}
                        handleKeyDownDecrement={(e) => handleKeyDown(e, 'decrement')}
                      />
                    )}
                  </CustomButton>

                  {!isOutOfStock && currentValue > 1 && (
                    <span className={styles.currentPrice}>
                      {`${product.price.toLocaleString()}₽ / ед`}
                    </span>
                  )}

                  {isOutOfStock && (isTablet || isMobile) && (
                    <DeleteButton
                      className={clsx(styles.productCardIconButton, styles.deleteButton)}
                      onClick={() => handleProductDelete(product.id)}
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
                onClick={() => handleProductDelete(product.id)}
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
              <Counter
                value={currentValue}
                maxValue={product.stock}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                handleKeyDownIncrement={(e) => handleKeyDown(e, 'increment')}
                handleKeyDownDecrement={(e) => handleKeyDown(e, 'decrement')}
              />
            </CustomButton>
            {currentValue > 1 && (
              <span className={styles.currentPrice}>
                {`${product.price.toLocaleString()}₽ / ед`}
              </span>
            )}
            <DeleteButton
              className={clsx(styles.productCardIconButton, styles.deleteButton)}
              onClick={() => handleProductDelete(product.id)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
