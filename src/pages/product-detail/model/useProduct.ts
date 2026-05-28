import { request } from '@/shared/api';
import { queryKeys } from '@/shared/config';
import { type ProductDetailed, productDetailedSchema } from '@/entities/product';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';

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
