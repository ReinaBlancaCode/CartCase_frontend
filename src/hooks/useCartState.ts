import { request } from '@/shared/api';
import { cartSummarySchema } from '@/types/cart';
import { useMutation, useQuery } from '@tanstack/react-query';

type TNewItem = {
  productId: number;
  quantity: number;
};

// ----- получение данных корзины ----- //
export const useGetCart = () => {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['basket'],
    queryFn: async () => await request('/api/cart', cartSummarySchema),
  });
  return {
    cart: data,
    isLoading,
    isError,
    error,
    refetch,
  };
};

// ----- добавление первой единицы определенного товара в корзину ----- //
export const useAddItemToCart = ({ productId, quantity }: TNewItem) => {
  const { mutate, data } = useMutation({
    mutationFn: () =>
      request('/api/cart/items', cartSummarySchema, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: productId, quantity: quantity }),
      }),
  });
  return { cart: data, addItemToCart: mutate };
};

// ----- изменение количества единиц определенного товара, ранее добавленного в корзину ----- //
export const useUpdateCartItemCount = ({ productId, quantity }: TNewItem) => {
  const { mutate, data } = useMutation({
    mutationFn: () =>
      request('/api/cart/items', cartSummarySchema, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: productId, quantity: quantity }),
      }),
  });
  return { cart: data, updateCartItemCount: mutate };
};

// ----- удалить определенный товар из корзины ----- //
export const useDeleteCartItem = (productId: number) => {
  const { mutate, data } = useMutation({
    mutationFn: () =>
      request(`/api/cart/items/${productId}`, cartSummarySchema, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      }),

    mutationKey: ['basket'],
  });
  return { cart: data, deleteCartItem: mutate };
};

// ----- полностью очистить корзину ----- //
export const useClearCart = () => {
  const { mutate, data } = useMutation({
    mutationFn: () =>
      request('/api/cart/clear', cartSummarySchema, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      }),

    mutationKey: ['basket'],
  });
  return { cart: data, clearCart: mutate };
};

// ----- применить промокод к товарам в корзине ----- //
export const useApplyPromo = (code: string) => {
  const { mutate, data } = useMutation({
    mutationFn: () =>
      request('/api/cart/promo-code', cartSummarySchema, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: code }),
      }),
    mutationKey: ['basket'],
  });
  return { cart: data, addItemToCart: mutate };
};

// ----- разместить заказ ----- //
export const placeOrder = () => {
  const { mutate, data } = useMutation({
    mutationFn: () =>
      request('/api/cart/checkout', cartSummarySchema, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      }),
    mutationKey: ['basket'],
  });
  return { cart: data, placeOrder: mutate };
};
