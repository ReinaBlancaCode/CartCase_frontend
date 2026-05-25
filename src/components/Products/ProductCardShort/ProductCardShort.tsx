import { Product } from '@/types/product';
import styles from './productCardShort.module.scss';
import clsx from 'clsx';
import { CustomButton } from '@/components/ui/button/Button';
import { Counter } from '@/components/ui/counter';
import { Link } from 'react-router-dom';
import { useCallback, useEffect, useState } from 'react';
import { handleResize } from '@/utils';
import { TScreenType } from '@/types';
import { LikeButton } from '@/components/ui/likeButton';
import { DeleteButton } from '@/components/ui/deleteButton';
import { useCountActions } from '@/utils/useCountActions';
import { useBasketState } from '@/store/useBasketState';

export interface ProductCardShortProps {
  product: Product;
  isLiked?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onClick: () => void;
}

export const ProductCardShort = ({
  product,
  isLiked,
  onClick,
}: ProductCardShortProps) => {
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
  const handleProductDelete = useBasketState((state) => state.removeFromBasket)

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
  console.log(product.isDiscounted);
  
  return (
    <div className={clsx(styles.productCard, isOutOfStock && styles.outOfStock)}>
      <div className={styles.productCardWrapper}>
        <Link className={styles.productCardImage} to={`/${product.id}`}>
          <img src={product.images[0]} alt={product.name} />

          {!isOutOfStock && product.isDiscounted && (
            <div className={styles.productCardDiscount}>
              <span className={styles.productCardDiscountText}>{product.discountNumber}%</span>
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
                <p className={styles.productCardType}>{product.type}</p>
              </Link>

              {!isOutOfStock && (
                <div className={styles.productCardPrice}>
                  <span className={styles.priceNew}>
                    {(product.price.new * currentValue).toLocaleString() + '₽'}
                  </span>
                  {product.price.old && (
                    <span className={styles.priceOld}>
                      {(product.price.old * currentValue).toLocaleString() + '₽'}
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
                    aria-label="Смотреть похожие товары"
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
                      {`${product.price.new.toLocaleString()}₽ / ед`}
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
              aria-lable="Смотреть похожие товары"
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
                {`${product.price.new.toLocaleString()}₽ / ед`}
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
