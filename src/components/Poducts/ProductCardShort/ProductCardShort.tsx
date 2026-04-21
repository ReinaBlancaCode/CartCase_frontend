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


export interface ProductCardShortProps {
  product: Product;
  value: number;
  isLiked?: boolean;
  className?: string,
  style?: React.CSSProperties,
  onDelete: (itemId: number) => void,
  onClick: () => void
}

export const ProductCardShort = ({ 
  product,
  value = 1,
  isLiked,
  onDelete,
  onClick
}: ProductCardShortProps) => {
  
  const [isFavorite, setIsFavorite] = useState(isLiked);
  const [screenOption, setScreenOption] = useState<TScreenType>(() => handleResize());
  const [currentValue, setCurrentValue] = useState(value);

  const isOutOfStock = product.stock === 0;
  const isDesktop = screenOption === 'desktop';
  const isTablet = screenOption === 'tablet';
  const isMobile = screenOption === 'mobile';
  const showMobileLike = screenOption !== 'desktop';
  const showDesktopButtons = isDesktop;
  const showTabletCart = !isOutOfStock && (isTablet || isMobile);
  const showCartStatus = (isOutOfStock) || (!isOutOfStock && isDesktop);
  
  const toggleLike = useCallback(() => {
    setIsFavorite(prev => !prev)
  }, []);

  const onDecrement = () => {
    if(currentValue === 1) {
      return;
    }
    setCurrentValue(prev => Math.max(1, prev-1));
  };

  const onIncrement = () => {
    if(currentValue === product.stock) {
      return;
    }
    setCurrentValue(prev => Math.min(prev+1, product.stock));
  };

  const handleKeyDown = useCallback((e: React.KeyboardEvent, action: 'increment' | 'decrement') => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if(action === 'increment') {
        onIncrement();
      } else {
        onDecrement();
      }
    }
  }, [onIncrement, onDecrement])
  
  useEffect(() => {
    const updateScreen = () => {
      const newScreenSize = handleResize();
      setScreenOption(newScreenSize);
      console.log(newScreenSize)
    }

    updateScreen();
    window.addEventListener('resize', updateScreen);

    return () => {
      window.removeEventListener('resize', updateScreen);
    };
  }, []);  

  return (
    <div className={clsx(styles.productCard,
      isOutOfStock && styles.outOfStock)}
    >
      <div className={styles.productCardWrapper}>      
        <Link 
          className={styles.productCardImage} 
          to={`/${product.id}`}
        >
          <img src={product.images[0]} alt={product.name} />

          {!isOutOfStock && product.isDiscounted && (
            <div className={styles.productCardDiscount}>
              <span className={styles.productCardDiscountText}>
                {product.discountNumber}%
              </span>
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
                styles.aboveImg)}
            />
          )}
        </Link>

        <div className={styles.productCardContent}>
          <div className={styles.productCardInfo}>
            <div className={clsx(styles.productCardInfoMain, isOutOfStock && styles.outOfStock)}>
              <Link  to={`/product/${product.id}`} className={styles.productCardDescription}>
                <h2 className={clsx(
                  styles.productCardTitle, 
                  {[styles.isOutOfStock]: isOutOfStock})}
                  title={product.name}
                >
                    {product.name}
                </h2>
                <p className={styles.productCardType}>
                    {product.type}
                </p>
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

              {showCartStatus  && 
                <div className={styles.productCartStatus}>
                  <CustomButton
                    text={isOutOfStock && isDesktop ? 'Смотреть похожие' : isOutOfStock ? 'Похожие' : undefined}
                    variant={isOutOfStock ? "not-available" : "add"}
                    disabled={false}
                    aria-disabled={isOutOfStock}
                    aria-lable='Смотреть похожие товары'
                    className={clsx(
                      styles.productCardButton,
                      isOutOfStock && styles.outOfStock
                    )}
                    onClick={isOutOfStock ? onClick : undefined}
                  >
                    {!isOutOfStock &&
                      <Counter 
                        value={currentValue} 
                        maxValue={product.stock} 
                        onIncrement={onIncrement} 
                        onDecrement={onDecrement}
                        handleKeyDownIncrement={(e) => handleKeyDown(e, 'increment')}
                        handleKeyDownDecrement={(e) => handleKeyDown(e, 'decrement')}                  
                      />
                    }
                  </CustomButton>

                  {!isOutOfStock && currentValue > 1 && (
                    <span className={styles.currentPrice}>
                      {`${product.price.new.toLocaleString()}₽ / ед`}
                    </span>
                  )}

                  {isOutOfStock && (isTablet || isMobile) && ( 
                    <DeleteButton 
                      className={clsx(styles.productCardIconButton, styles.deleteButton)} 
                      onClick={() => onDelete(Number(product.id))}
                    />
                  )}
                </div>
              }
            </div>
            {product.stock === 1 && (
              <span className={styles.productCardWarningMessage}>
                Осталась 1 шт
              </span>
            )}
          </div>

          {showDesktopButtons && (
            <div className={styles.productCardIconButtons}>
              <LikeButton 
                isLiked={isFavorite ? true : false} onClick={toggleLike} 
                className={clsx(styles.productCardIconButton, isOutOfStock && styles.outOfStock)}
              />
              <DeleteButton 
                className={clsx(styles.productCardIconButton)} 
                onClick={() => onDelete(Number(product.id))}/>
            </div>
          )}
        </div>
      </div>

      {showTabletCart && (
        (<div className={styles.productCartStatusWrapper}>
          <div className={styles.productCartStatus}>
            <CustomButton
              variant={isOutOfStock ? "not-available" : "add"}
              disabled={isOutOfStock}
              aria-disabled={isOutOfStock}
              aria-lable='Смотреть похожие товары'
              className={clsx(
                styles.productCardButton,
                isOutOfStock && styles.outOfStock
              )}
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
              <DeleteButton className={clsx(styles.productCardIconButton, styles.deleteButton)} onClick={() => onDelete(Number(product.id))}/>
          </div>
        </div>)
      )}
    </div>
  )
}
