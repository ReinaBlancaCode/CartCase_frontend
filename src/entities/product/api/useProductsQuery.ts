import { useQuery } from '@tanstack/react-query';

import { request } from '@/shared/api';
import { queryKeys } from '@/shared/config';

import { productCardListSchema } from '../model/types';

export const useProductsQuery = (query: string) => {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryFn: () => request(`/api/catalog/products${query ? `?${query}` : ''}`, productCardListSchema),
    queryKey: [queryKeys.products.catalog, query],
    staleTime: Infinity,
  });

  return { products: data, isPending, isError, error, refetch };
};
