import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { request } from '@/api';
import { type Product, productSchema, validSchema } from '@/types';
// import { ProductDetails } from '@/components/ProductDetails/ProductDetails';
import products from '../../data/products.json';
import { z } from 'zod';
import { ValidProduct } from '@/types/product';
import { ProductDetails } from './ProductDetails/ProductDetails';

type ProductState = {
  product: ValidProduct | undefined;
  error: string | null;
  isLoading: boolean;
};

export const ProductDetailPage = () => {
  const { id } = useParams();

  // Состояние для хранения данных о товаре, ошибке и статусе загрузки
  const [productState, setProductState] = useState<ProductState>({
    product: undefined,
    error: null,
    isLoading: false,
  });

  useEffect(() => {
    // Функция для получения данных о товаре по ID
    const getProductByid = async () => {
      setProductState((prev) => ({ ...prev, isLoading: true }));

      try {
        const data = await request(`/api/catalog/products/${id}`, validSchema);

        setProductState((prev) => ({ ...prev, product: data }));
      } catch (err) {
        // Обработка ошибок: если это ошибка валидации Zod, выводим общее сообщение, иначе выводим конкретное сообщение ошибки
        if (err instanceof z.ZodError) {
          setProductState((prev) => ({ ...prev, error: 'Неизвестная ошибка' }));

          console.error(err);

          // Иначе, если это не ошибка валидации, выводим конкретное сообщение ошибки
        } else {
          const errorMessage = err instanceof Error ? err.message : 'Неизвестная ошибка'; // Получаем сообщение ошибки, если это объект Error, иначе используем общее сообщение

          setProductState((prev) => ({ ...prev, error: errorMessage }));

          console.error('Ошибка загрузки товара:', err);
        }
      } finally {
        setProductState((prev) => ({ ...prev, isLoading: false }));
      }
    };

    getProductByid();
  }, [id]);

  return (
    <>
      {/* <ProductDetails productId={id} product={productState.product} /> */}
      <ProductDetails />
    </>
  );
};
export default ProductDetailPage;
