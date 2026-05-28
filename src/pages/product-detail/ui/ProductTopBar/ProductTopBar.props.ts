import {type ProductDetailed } from '@/entities/product';

export interface ProductTopBarProps {
  product: Pick<ProductDetailed, 'is_favorite' | 'id' | 'breadcrumbs'>;
}
