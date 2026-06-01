import { request } from '@/shared/api';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@/shared/config';
import { productCardListSchema } from '../model/types';

export const useProductsQuery = () => {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryFn: () => request('/api/catalog/products', productCardListSchema),
    queryKey: queryKeys.products.catalog,
    staleTime: Infinity,
  });

  return { products: data, isPending, isError, error, refetch };
};
