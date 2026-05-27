import { ProductCard } from '@/types/product'
import { create } from 'zustand'

interface BasketItem extends ProductCard {
  itemsCount: number;
}

interface BasketState {
  products: BasketItem[];
  discount: number | null;
  promoDiscount: number | null;
  promoCode: string | null;
  addToBasket: (product: ProductCard) => void;
  removeFromBasket: (productId: number) => void;
  updateItemsCount: (productId: number, count: number) => void;
  clearBasket: () => void
}

export const useBasketState = create<BasketState>((set) => ({
  products: [],
  discount: null,
  promoDiscount: null,
  promoCode: null,
  addToBasket: (product) => set((state) => {
    const isInBasket = state.products.find(el => el.id === product.id);
    if (isInBasket) {
      return {
        products: state.products.map(item => 
          item.id === product.id ? { ...item, itemsCount: item.itemsCount + 1 } : item
        )
      };
    }
    
    return { products: [...state.products, { ...product, itemsCount: 1 }] };
  }),
  removeFromBasket: (productId) => set((state) => ({
    products: state.products.filter(item => item.id !== productId)
  })),
  updateItemsCount: (productId, count) => set((state) => ({
    products: state.products.map(item => item.id === productId ? {...item, itemsCount: Math.max(1, count)} : item)
  })),
  clearBasket: () => set({products: []})
}))