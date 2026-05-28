import { ProductDetailed } from '@/entities/product';

export interface ProductPurchasePanelProps {
  product: ProductDetailed;
  /**
   * 'card' - для отображения всего в панели, 'sticky' - для отображения только кнопки в панели
   */
  variant?: 'card' | 'sticky';
}
