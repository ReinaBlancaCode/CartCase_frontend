import { type ProductDetailed } from '../../model/types';

export interface ProductDetailSummaryProps {
  product: ProductDetailed;
  showHeader?: boolean;
  showPrice?: boolean;
}
