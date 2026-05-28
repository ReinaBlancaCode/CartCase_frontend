import { ProductDetailed } from '@/entities/product';

export interface ProductSummaryProps {
  product: ProductDetailed;
  showHeader?: boolean;
  showPrice?: boolean;
}
