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
  favorite?: boolean;
};

// Загружаем сохранённые favorites из sessionStorage
const savedFavorites = sessionStorage.getItem('favoriteProducts');
const initialFavorites: Product[] = savedFavorites ? JSON.parse(savedFavorites) : [];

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
  discountNumber: Math.trunc((dto.old_price / dto.price) * 100 - 1),
  favorite: initialFavorites.some((fav) => fav.id === dto.id),
});

interface ProductsState {
  products: Product[];
  favorites: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  toggleFavorite: (productId: number) => void;
}

export const useProductState = create<ProductsState>((set) => {
  return {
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

        const data: ProductResponse[] = await response.json();

        const dataModifyed = data.map(mapToProduct);

        set({ products: dataModifyed });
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
  };
});
