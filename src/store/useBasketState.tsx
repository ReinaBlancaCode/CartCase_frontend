import { Product } from '@/types/product'
import { create } from 'zustand'

interface BasketState {
  products: Product[];
  totalPrice: number | null;
  discount: number | null;
  promoDiscount: number | null;
  promoCode: string | null;

}

export const useBasketState = create<BasketState>((set) => ({
  products: [],
  totalPrice: null,
  discount: null,
  promoDiscount: null,
  promoCode: null
}))