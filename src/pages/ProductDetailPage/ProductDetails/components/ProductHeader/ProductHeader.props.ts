import { Product } from '@/types';

export interface ProductHeaderProps {
  product: Pick<Product, 'name' | 'short_description'>;
  showTitle?: boolean;
  showDescription?: boolean;
}
