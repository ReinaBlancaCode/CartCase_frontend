import {
  addItem,
  clearCart,
  deleteItemFromCart,
  getCart,
  updateItemQuantity,
  applyPromo,
  palceOrder,
  TNewItem,
} from '@/entities/cart/api/cart.api';
import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';

export const useCart = () => {
  const queryClient = useQueryClient();
  const invalidateQueries = () => queryClient.invalidateQueries({ queryKey: ['cart'] });

  // ----- получение данных корзины ----- //
  const { data: cart } = useSuspenseQuery({
      queryKey: ['cart'],
      queryFn: getCart,
      gcTime: 1000 * 60 * 30,
    });

  // ----- добавление первой единицы определенного товара в корзину ----- //
  const addItemToCart = useMutation({
    mutationFn: (item: TNewItem) => addItem(item),
    onSuccess: invalidateQueries,
  });

  // ----- изменение количества единиц определенного товара, ранее добавленного в корзину ----- //
  const updateCartItemCount = useMutation({
    mutationFn: (item: TNewItem) => updateItemQuantity(item),
    onSuccess: invalidateQueries,
  });

  // ----- удалить определенный товар из корзины ----- //
  const deleteCartItem = useMutation({
    mutationFn: (itemId: number) => deleteItemFromCart(itemId),
    onSuccess: invalidateQueries,
  });

  // ----- полностью очистить корзину ----- //
  const clearAllItems = useMutation({
    mutationFn: () => clearCart(),
    onSuccess: invalidateQueries,
  });

  // ----- применить промокод к товарам в корзине ----- //
  const applyPromoCode = useMutation({
    mutationFn: (code: string) => applyPromo(code),
    onSuccess: invalidateQueries,
  });

  // ----- разместить заказ ----- //
  const placeFinalOrder = useMutation({
    mutationFn: () => palceOrder(),
    onSuccess: invalidateQueries,
  });

  return {
    cart,
    addItem: addItemToCart.mutate,
    updateCount: updateCartItemCount.mutate,
    removeItem: deleteCartItem.mutate,
    clearCart: clearAllItems.mutate,
    applyPromo: applyPromoCode.mutate,
    placeOrder: placeFinalOrder.mutate
  };
};
