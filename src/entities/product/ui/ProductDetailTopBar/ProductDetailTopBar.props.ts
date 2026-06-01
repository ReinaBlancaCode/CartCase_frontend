import { type ProductDetailed } from '../../model/types';

export interface ProductDetailTopBarProps {
  product: Pick<ProductDetailed, 'breadcrumbs'>;
  actions: React.ReactNode;
}
