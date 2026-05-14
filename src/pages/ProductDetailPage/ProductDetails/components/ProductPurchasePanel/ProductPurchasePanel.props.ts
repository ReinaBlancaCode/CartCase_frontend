import { Product } from '@/types';

export interface ProductPurchasePanelProps {
  product: Product;
  /**
   * 'card' - для отображения всего в панели, 'sticky' - для отображения только кнопки в панели
   */
  variant?: 'card' | 'sticky';
}
