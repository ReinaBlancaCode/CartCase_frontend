import { Product } from '@/types/product';
import { create } from 'zustand';

type ProductResponse = {
  id: number;
  name: string;
  rating: number;
  price: number;
  old_price: number;
  has_discount: boolean;
  currency: string;
  image: string;
  stock: number;
  is_available: boolean;
  is_critical_stock: boolean;
  is_new: boolean;
  is_best_seller: boolean;
  is_special_offer: boolean;
  category_id: number;
};

const mapToProduct = (dto: ProductResponse): Product => ({
  id: dto.id,
  name: dto.name,
  price: {
    new: dto.price,
    old: dto.old_price,
    currency: dto.currency,
  },
  rating: dto.rating,
  stock: dto.stock,
  images: [dto.image],
  isAvailable: dto.is_available,
  isDiscounted: dto.has_discount,
  discountNumber: Math.trunc((dto.old_price / dto.price) * 100 - 1)
});

interface ProductsState {
  products: Product[];
  favorites: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  toggleFavorite: (productId: number) => void;
}

export const useProductState = create<ProductsState>((set) => ({
  products: [],
  favorites: [],
  isLoading: false,
  error: null,
  fetchProducts: async () => {
    set({ isLoading: true, error: null });

    try {
      const baseUrl = '/api/catalog/products';
      const response = await fetch(baseUrl);
    set({ isLoading: true, error: null });

    try {
      const baseUrl = '/api/catalog/products';
      const response = await fetch(baseUrl);

      if (!response.ok) {
        throw new Error(`Ошибка: ${response.status}`);
      }
      if (!response.ok) {
        throw new Error(`Ошибка: ${response.status}`);
      }

      const data: ProductResponse[] = await response.json();
      const dataModifyed = data.map(mapToProduct);
      set({ products: dataModifyed });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ isLoading: false });
    }
  },
}));
