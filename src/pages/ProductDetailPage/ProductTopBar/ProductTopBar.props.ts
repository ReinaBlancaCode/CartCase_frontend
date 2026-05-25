import { ProductDetailed } from '@/types';

export interface ProductTopBarProps {
  product: Pick<ProductDetailed, 'is_favorite' | 'id' | 'breadcrumbs'>;
}
