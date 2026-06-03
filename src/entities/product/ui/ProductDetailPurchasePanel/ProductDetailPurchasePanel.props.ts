import { type ProductDetailed } from '../../model/types';

export interface ProductDetailPurchasePanelProps {
  product: ProductDetailed;
  /**
   * 'card' - для отображения всего в панели, 'sticky' - для отображения только кнопки в панели
   */
  variant?: 'card' | 'sticky';
}
