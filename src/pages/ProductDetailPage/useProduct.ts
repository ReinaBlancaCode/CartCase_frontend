import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { type ProductDetailed, productDetailedSchema } from '@/types';
import { request } from '@/api';
import { queryKeys } from '@/shared/config';

export const useProduct = () => {
  const { id } = useParams();
  const productId = id ? +id : undefined;

  const { data, isPending, isError, error, refetch } = useQuery<ProductDetailed>({
    queryFn: async () => await request(`/api/catalog/products/${productId}`, productDetailedSchema),

    queryKey: queryKeys.products.detail(productId),
    enabled: !!id,
    staleTime: Infinity,
  });

  return { product: data, isPending, isError, error, refetch };
};
