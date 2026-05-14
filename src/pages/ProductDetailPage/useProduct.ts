import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { type Product, productSchema } from '@/types';
import { request } from '@/api';
// import z from 'zod';

export const useProduct = () => {
  const { id } = useParams();
  const { data, isPending, isError, error, refetch } = useQuery<Product>({
    queryFn: async () => {
      const data = await request(`/api/catalog/products/${id}`, productSchema);
      return { ...data, favorite: false };
    },
    queryKey: ['product', id],
    enabled: !!id, // Запрос будет выполняться только если id существует
  });

  return { product: data, isPending, isError, error, refetch };
};
