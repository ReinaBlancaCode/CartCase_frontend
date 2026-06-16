import { useQuery } from '@tanstack/react-query';

import { request } from '@/shared/api';
import { queryKeys } from '@/shared/config';

import { filtersSchema } from './types';

export const useFiltersData = (isOpenFilters: boolean) => {
  const { data } = useQuery({
    queryFn: () => request('/api/catalog/filters', filtersSchema),
    queryKey: queryKeys.filtersData,
    enabled: !!isOpenFilters,
    staleTime: Infinity,
  });

  return { filtersData: data };
};
