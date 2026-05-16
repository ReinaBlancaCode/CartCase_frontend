import { Product } from '@/types';

export interface ProductSummaryProps {
  product: Product;
  showHeader?: boolean;
  showPrice?: boolean;
}
