import { ProductDetailed } from '@/entities/product';

export interface ProductDescriptionSectionProps {
  title?: string;
  product: ProductDetailed;
  showShortDescription?: boolean;
}
