import { ProductDetailed } from '@/entities/product';

export interface ProductHeaderProps {
  product: Pick<ProductDetailed, 'name' | 'short_description'>;
  showTitle?: boolean;
  showDescription?: boolean;
}
