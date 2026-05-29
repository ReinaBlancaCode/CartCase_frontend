import { useCallback } from 'react';
import { useCountActions } from '@/shared/lib/hooks/useCountActions';
import { CustomButton } from '@/shared/ui/button';
import { Counter } from '@/shared/ui/counter';
import { useBasketState } from '@/store/useBasketState';
import { ProductDetailPrice } from '../ProductDetailPrice/ProductDetailPrice';
import { ProductDetailPurchasePanelProps } from './ProductDetailPurchasePanel.props';
import styles from './ProductDetailPurchasePanel.module.scss';

export const ProductDetailPurchasePanel = ({
  product,
  variant = 'card',
}: ProductDetailPurchasePanelProps) => {
  // TODO: Вынести логику корзины в features по FSD
  
  const { onDecrement, onIncrement, currentValue } = useCountActions(product.id);
  const basketItems = useBasketState((state) => state.products);
  const currentItem = basketItems.find((el) => el.id === product.id);
  const isOutOfStock = product.stock === 0;

  const isInBasket = !!currentItem;

  const addToBasket = useBasketState((state) => state.addToBasket);

  const handleAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isOutOfStock) {
      addToBasket(product);
    }
  };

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

  const isCard = variant === 'card';

  return (
    <div className={styles.productDetailPurchasePanel}>
      {isCard && (
        <>
          <ProductDetailPrice
            price={product.price}
            oldPrice={product.old_price ?? undefined}
            isOutOfStock={isOutOfStock}
          />
          {!isOutOfStock && (
            <p className={styles.deliveryInfo}>
              доставим в течении 3-х дней после подтверждения оплаты
            </p>
          )}
        </>
      )}

      <CustomButton
        className={styles.addToCartBtton}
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
      >
        {isOutOfStock ? (
          'Нет в наличии'
        ) : isInBasket ? (
          <Counter
            value={currentValue}
            maxValue={currentItem.stock}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            handleKeyDownDecrement={(e) => handleKeyDown(e, 'decrement')}
            handleKeyDownIncrement={(e) => handleKeyDown(e, 'increment')}
          />
        ) : (
          'Добавить'
        )}
      </CustomButton>
    </div>
  );
};
