import { useQuery } from '@tanstack/react-query';

import { request } from '@/shared/api';
import { queryKeys } from '@/shared/config';

import { productCardListSchema } from './../model/types';

export const useSimilarProductsQuery = (category_id: number) => {
  const {
    data: similarProducts,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryFn: () =>
      request(`/api/catalog/products?category_id=${category_id}`, productCardListSchema),
    queryKey: queryKeys.products.similar(category_id),
    staleTime: 1000 * 60, // 1 minute
    gcTime: 1000 * 60, // 1 minute
    enabled: !!category_id,
  });

  return {
    similarProducts,
    isLoading,
    isError,
    error,
    refetch,
  };
};
