import { ProductDetailed } from '../../model/types';

export interface ProductDetailHeaderProps {
  product: Pick<ProductDetailed, 'name' | 'short_description'>;
  showTitle?: boolean;
  showDescription?: boolean;
}
