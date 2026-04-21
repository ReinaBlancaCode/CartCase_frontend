import { Product } from '@/types/product'
import { create } from 'zustand'
import Image from '@assets/images/productCard-1.jpg';

interface ProductsState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>
}

export const useProductState = create<ProductsState>((set) => ({
  products: [],
  isLoading: false,
  error: null,
  fetchProducts: async () => {
      set({isLoading: true, error: null});
     
      try {
        const baseUrl = '/api/catalog/products';
        const response = await fetch(baseUrl);

        if (!response.ok) {
          throw new Error(`Ошибка: ${response.status}`);
        }

        const data = await response.json();
        const dataModifyed = data.map((el: any)=> {
          
          return {
            ...el,
            type: '',
            article: '',
            price: {
              new: el.price,
              old: el.old_price,
              currency: el.currency,
            },
            stock: 3,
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
          };
        })
        set({products: dataModifyed});
      } catch (err: any) {
        set({error: err.message});
      } finally {
        set({isLoading: false});
      }
    }
}))