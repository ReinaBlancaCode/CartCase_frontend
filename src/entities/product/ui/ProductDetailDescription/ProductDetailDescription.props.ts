import { ProductDetailed } from '../../model/types';

export interface ProductDetailDescriptionProps {
  title?: string;
  product: ProductDetailed;
  showShortDescription?: boolean;
}
