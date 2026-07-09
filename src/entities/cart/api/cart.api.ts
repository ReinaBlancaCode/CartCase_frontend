import {
  cartSummarySchema,
  orderResponseSchema,
  promoCodeListResponseSchema,
} from '@/entities/cart/model/types';

import { request } from '@/shared/api';

export type TNewItem = {
  product_id: number;
  quantity: number;
};

export function getCart() {
  return request('/api/cart', cartSummarySchema);
}

export function addItem(newItem: TNewItem) {
  return request('/api/cart/items', cartSummarySchema, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newItem),
  });
}

export function updateItemQuantity(newItem: TNewItem) {
  return request('/api/cart/items', cartSummarySchema, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newItem),
  });
}

export function deleteItemFromCart(id: number) {
  return request(`/api/cart/items/${id}`, cartSummarySchema, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
}

export function clearCart() {
  return request('/api/cart/clear', cartSummarySchema, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
}

export function allPromoCodes() {
  return request('/api/cart/promo-codes', promoCodeListResponseSchema, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
}

export function applyPromo(code: string) {
  return request('/api/cart/promo-code', cartSummarySchema, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code }),
  });
}

//удалить промокод из корзины
export function removePromo() {
  return request('/api/cart/promo-code', cartSummarySchema, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
}

export function palceOrder() {
  return request('/api/cart/checkout', orderResponseSchema, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
}
