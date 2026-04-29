import { create } from 'zustand';
import { Product } from '@/types/product';
import Image from '@assets/images/productCard-1.jpg';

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

      if (!response.ok) {
        throw new Error(`Ошибка: ${response.status}`);
      }

      // Читаем сохранённое избранное из sessionStorage
      const favorites: Product[] = JSON.parse(sessionStorage.getItem('favoriteProducts') || '[]');
      // Проверяем, есть ли товар в избранном по id
      const favoriteById = (productId: number) => favorites.some((item) => item.id === productId);

      // Приводим ответ API к формату Product
      const data = await response.json();
      const dataModifyed = data.map((el: any) => {
        return {
          ...el,
          type: '',
          article: '',
          price: {
            new: el.price,
            old: el.old_price,
            currency: el.currency,
          },
          stock: el.stock,
          rating: 3,
          reviewsCount: 5,
          manufacturerCountry: '',
          deliveryDays: '2',
          thumbnail: '',
          images: [Image],
          descriptionShort: '',
          descriptionFull: '',
          isAvailable: el.is_available,
          isDiscounted: true,
          discountNumber: 15,
          favorite: favoriteById(el.id),
        };
      });

      // Сохраняем товары и список избранного в store
      set({ products: dataModifyed, favorites: [...favorites] });
    } catch (err: any) {
      // Показываем текст ошибки пользователю.
      set({ error: err.message });
    } finally {
      // Снимаем индикатор загрузки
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
