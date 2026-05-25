import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { type Product, productSchema } from '@/types';
import { request } from '@/api';
import { queryKeys } from '@/config';

export const useProduct = () => {
  const { id } = useParams();
  const productId = id ? +id : undefined;

  const { data, isPending, isError, error, refetch } = useQuery<Product>({
    queryFn: async () => await request(`/api/catalog/products/${productId}`, productSchema),

    queryKey: queryKeys.products.detail(productId),
    enabled: !!id,
    staleTime: Infinity,
  });

  return { product: data, isPending, isError, error, refetch };
};
