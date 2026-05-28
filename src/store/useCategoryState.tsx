import { CategoryResponse } from '@/shared/types/category';
import { create } from 'zustand';




interface CategoriesState {
  categories: CategoryResponse[];
  isLoading: boolean;
  error: string | null;
  fetchCategories: () => Promise<void>;
}

export const useCategoriesState = create<CategoriesState>((set) => ({
  categories: [],
  isLoading: false,
  error: null,
  fetchCategories: async () => {
    set({ isLoading: true, error: null });

    try {
      const response = await fetch('/api/catalog/categories');

      if (!response.ok) {
        throw new Error(`Ошибка: ${response.status}`);
      }

      const data: CategoryResponse[] = await response.json();
     
      set({ categories: data });
    } catch (err: any) {
      set({ error: err.message });
    } finally {
      set({ isLoading: false });
    }
  },
}));
