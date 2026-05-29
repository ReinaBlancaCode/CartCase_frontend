import { useCallback } from 'react';
import { useCountActions } from '@/shared/lib/hooks/useCountActions';
import { CustomButton } from '@/shared/ui/button';
import { Counter } from '@/shared/ui/counter';

import { ProductDetailPrice } from '../ProductDetailPrice/ProductDetailPrice';
import { ProductDetailPurchasePanelProps } from './ProductDetailPurchasePanel.props';
import styles from './ProductDetailPurchasePanel.module.scss';
import { useCart } from '@/entities/cart/api/useCart';

export const ProductDetailPurchasePanel = ({
  product,
  variant = 'card',
}: ProductDetailPurchasePanelProps) => {
  // TODO: Вынести логику корзины в features по FSD

  const { onDecrement, onIncrement } = useCountActions(product.id);
  const { cart } = useCart();
  const cartProducts = cart.cart_items;
  const currentItem = cartProducts.find((el) => el.product_id === product.id);

  const isOutOfStock = product.stock === 0;

  const isInBasket = !!currentItem;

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
            ? onIncrement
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
            value={currentItem.quantity}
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
