import { Product } from '@/types/product';
import IconStar from '../../../assets/icons/Icon-star-grey.svg?react';
import clsx from 'clsx';
import { CustomButton } from '@/components/ui/button/Button';
import { Link } from 'react-router-dom';
import { useCategoriesState } from '@/store/useCategoryState';
import { useBasketState } from '@/store/useBasketState';
import { Counter } from '@/components/ui/counter';
import { useCountActions } from '@/utils/useCountActions';
import { useCallback, useEffect, useState } from 'react';
import { useProductsState } from '@/store/useProductsState';
import { LikeButton } from '@/components/ui/likeButton';
import styles from './ProductCard.module.scss';
import { ToastComponent } from '@/components/ui/toastComponent/toastComponent';

export interface ProductCardProps {
  product: Product;
  isFiltersOpen?: boolean;
  handleUndoRemove?: (productId: number) => void;
}

export const ProductCard = ({ product, isFiltersOpen, handleUndoRemove }: ProductCardProps) => {
  const isOutOfStock = product.stock === 0;

  // Функция тоггл из стора для добавления/удаления товара из избранного
  const toggleFavorite = useProductsState((state) => state.toggleFavorite);

  // Обработчик клика по кнопке "лайк"
  const handleFavoriteClick = () => {
    toggleFavorite(product.id);
    if (product.favorite && handleUndoRemove) {
      handleUndoRemove(product.id);
    }
  };

  const categoryName = useCategoriesState(
    (state) => state.categories.find((c) => c.id === product.categoryId)?.name
  );

  const basketItems = useBasketState((state) => state.products);
  const currentItem = basketItems.find((el) => el.id === product.id);

  const isInBasket = !!currentItem;

  const addToBasket = useBasketState((state) => state.addToBasket);

  const handleAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isOutOfStock) {
      addToBasket(product);
      handleChangeBasketStatus(product);
    }
  };

  const { onDecrement, onIncrement, currentValue } = useCountActions(product.id);
  const isLastInBasket = currentValue === 1;

  const removeFromBasket = useBasketState((state) => state.removeFromBasket);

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

  const [lastChangedProduct, setLastChangedProduct] = useState<Product | null>(null);
  useEffect(() => {
    if (lastChangedProduct === null) return;

    const closeToastTimer = setTimeout(() => {
      setLastChangedProduct(null);
    }, 3500);

    return () => {
      clearTimeout(closeToastTimer);
    };
  }, [lastChangedProduct]);

  // Показываем undo-тост после добавления в корзину
  const handleChangeBasketStatus = (product: Product) => {
    setLastChangedProduct(product);
  };
  const toastVisible = lastChangedProduct !== null;

  return (
    <>
      {toastVisible && (
        <ToastComponent
          product={lastChangedProduct}
          setLastChangedProduct={setLastChangedProduct}
          withButton
          title={isInBasket ? "Товар добавлен в корзину" : "Товар удален из корзины"}
        />
      )}
      <div
        className={clsx(
          styles.productCard,
          isOutOfStock && styles['productCard--outOfStock'],
          isFiltersOpen && styles['productCard--filtersOpen']
        )}
      >
        <LikeButton
          className={styles.productCard__favoriteButton}
          onClick={handleFavoriteClick}
          isLiked={product.favorite}
        />
        <Link to={`/product/${product.id}`} className={styles.productCard__link}>
          {/* Оверлей "Нет в наличии"*/}
          {isOutOfStock && <div className={styles.productCard__outOfStockOverlay}></div>}

          {/* сейчас div, но потом будет img */}
          <div
            className={clsx(
              styles.productCard__imgWrapper,
              isFiltersOpen && styles['productCard__imgWrapper--filtersOpen']
            )}
          >
            <img
              className={clsx(
                styles.productCard__img,
                isFiltersOpen && styles['productCard__img--filtersOpen']
              )}
              src={product.images[0]}
              alt={product.name}
            />

            {product.isDiscounted && (
              <div className={styles.productCard__discount}>
                <span className={styles.productCard__discountText}>{product.discountNumber}%</span>
              </div>
            )}
          </div>
          <div className={styles.productCard__info}>
            <div className={styles.productCard__price}>
              <span className={styles.productCard__priceNew}>
                <span className={styles.productCard__number}>
                  {product.price.new.toLocaleString('ru-RU')}
                </span>
                <span className={styles.productCard__currency}>{product.price.currency}</span>
              </span>
              {product.price.old ? (
                <span className={styles.productCard__priceOld}>
                  <span
                    className={clsx(
                      styles.productCard__number,
                      styles['productCard__number--grey']
                    )}
                  >
                    {product.price.old.toLocaleString('ru-RU')}
                  </span>
                  <span
                    className={clsx(
                      styles.productCard__currency,
                      styles['productCard__currency--grey']
                    )}
                  >
                    {product.price.currency}
                  </span>
                </span>
              ) : null}
            </div>

            <div className={styles.productCard__subtitle}>
              <div className={styles.productCard__titleContainer}>
                <h2 className={styles.productCard__title} title={product.name}>
                  {product.name}
                </h2>
              </div>
              <p className={styles.productCard__text} title={categoryName}>
                {categoryName}
              </p>
            </div>

            <div className={styles.productCard__rating}>
              <div className={styles.productCard__starsWrapper}>
                <span className={styles.productCard__stars}>
                  <IconStar width={14} height={13} />
                </span>
                <span className={styles.productCard__ratingNumber}>{product.rating}</span>
              </div>

              <div className={styles.productCard__assessment}>
                <span className={styles.productCard__reviews}>{product.reviewsCount}</span>

                <span className={styles.productCard__ratings}>оценок</span>
              </div>
            </div>
            <p className={styles.productCard__availability}>
              {isOutOfStock ? 'Нет в наличии' : `${product.stock} в наличии`}
            </p>
          </div>
          <CustomButton
            element={isInBasket ? 'counter' : 'button'}
            width={'full'}
            height={'default'}
            onClick={
              !isInBasket
                ? handleAddClick
                : (e: React.MouseEvent) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }
            }
            disabled={isOutOfStock}

            //text={isOutOfStock ? "Нет в наличии" : "Добавить"}
            //variant={isOutOfStock ? "not-available" : "add"}
            //disabled={isOutOfStock}
            //className={clsx(
            //styles.productCard__button,
            // isFiltersOpen && styles['productCard__button--filtersOpen']
            //)}
          >
            {isOutOfStock ? (
              'Нет в наличии'
            ) : isInBasket ? (
              <Counter
                value={currentValue}
                maxValue={currentItem.stock}
                onIncrement={onIncrement}
                onDecrement={() => {
                  onDecrement();
                  if (isLastInBasket) {
                    removeFromBasket(product.id);
                    handleChangeBasketStatus(product);
                  }
                }}
                handleKeyDownDecrement={(e) => handleKeyDown(e, 'decrement')}
                handleKeyDownIncrement={(e) => handleKeyDown(e, 'increment')}
              />
            ) : (
              'Добавить'
            )}
          </CustomButton>
        </Link>
      </div>
    </>
  );
};;
