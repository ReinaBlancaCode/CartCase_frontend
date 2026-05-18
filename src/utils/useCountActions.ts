import { useBasketState } from '@/store/useBasketState';

export const useCountActions = (id: number) => {
  const basketProduct = useBasketState((state) => state.products.find((el) => el.id === id));
  const currentValue = basketProduct?.itemsCount || 0;
  const updateCount = useBasketState((state) => state.updateItemsCount);

  const onDecrement = () => {
    if (currentValue > 0) {
      console.log('decrement');
      updateCount(id, currentValue - 1);
    }
    return;
  };

  const onIncrement = () => {
    if (currentValue < basketProduct!.stock) {
      updateCount(id, currentValue + 1);
    }
    return;
  };

  return { onDecrement, onIncrement, currentValue };
};
