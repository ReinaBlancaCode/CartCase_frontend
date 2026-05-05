import { create } from 'zustand';

export type CategoryResponse = {
  id: number;
  name: string;
  slug: string;
  parent_id: 0;
  external_code: string;
  level: 0;
  filter_synonyms: string;
};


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
