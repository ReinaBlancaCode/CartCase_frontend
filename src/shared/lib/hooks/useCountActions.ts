import { useCart } from '@/entities/cart/api/useCart';

export const useCountActions = (id: number) => {
  const { cart, addItem, updateCount, removeItem } = useCart();

  const currentProduct = cart?.cart_items?.find((el) => el.product_id === id);
  const currentValue = currentProduct?.quantity ?? 0;

  const onDecrement = () => {
    if (currentValue === 1) removeItem(id);
    if (currentValue > 1) {
      updateCount({ product_id: id, quantity: currentValue - 1 });
    }
    return;
  };

  const onIncrement = () => {
    if (!currentProduct) {
      addItem({ product_id: id, quantity: 1 });
    }
    if (currentProduct && currentValue < currentProduct.stock) {
      updateCount({ product_id: id, quantity: currentValue + 1 });
    }
    return;
  };

  return { onDecrement, onIncrement, currentProduct, currentValue };
};
