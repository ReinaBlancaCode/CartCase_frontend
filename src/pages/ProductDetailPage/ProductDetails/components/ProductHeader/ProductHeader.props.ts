import { ProductDetailed } from '@/types';

export interface ProductHeaderProps {
  product: Pick<ProductDetailed, 'name' | 'short_description'>;
  showTitle?: boolean;
  showDescription?: boolean;
}
