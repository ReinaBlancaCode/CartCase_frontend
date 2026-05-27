import { ProductCard } from '@/types/product';
import { create } from 'zustand';

// Загружаем сохранённые favorites из sessionStorage
const savedFavorites = sessionStorage.getItem('favoriteProducts');
const initialFavorites: ProductCard[] = savedFavorites ? JSON.parse(savedFavorites) : [];

const getSymbol = (currencyCode: string) => {
  return (0)
    .toLocaleString('ru-RU', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
    .replace(/\d/g, '')
    .trim();
};

interface ProductsState {
  products: ProductCard[];
  favorites: ProductCard[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  toggleFavorite: (productId: number) => void;
}

export const useProductsState = create<ProductsState>((set) => ({
  products: [],
  favorites: initialFavorites,
  isLoading: false,
  error: null,
  fetchProducts: async () => {
    set({ isLoading: true, error: null });

    try {
      const baseUrl = '/api/catalog/products';
      const response = await fetch(baseUrl);
      set({ isLoading: true, error: null });

      if (!response.ok) {
        throw new Error(`Ошибка: ${response.status}`);
      }

      const data: ProductCard[] = await response.json();


      set({ products: data });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ isLoading: false });
    }
  },
  toggleFavorite: (productId: number) => {
    set((state) => {
      // Находим товар по id
      const product = state.products.find((item) => item.id === productId);
      if (!product) {
        return state;
      }

      // Смотрим, был ли товар уже в избранном
      const isFavorite = state.favorites.some((item) => item.id === productId);

      // Собираем новый список избранного
      const nextFavorites = isFavorite
        ? state.favorites.filter((item) => item.id !== productId)
        : [{ ...product, favorite: true }, ...state.favorites];

      // Обновляем флаг favorite только у нужного товара
      const nextProducts = state.products.map((item) =>
        item.id === productId ? { ...item, favorite: !isFavorite } : item
      );

      // Сохраняем итог в sessionStorage
      sessionStorage.setItem('favoriteProducts', JSON.stringify(nextFavorites));

      // Возвращаем новое состояние store
      return {
        favorites: nextFavorites,
        products: nextProducts,
      };
    });
  },
}));
