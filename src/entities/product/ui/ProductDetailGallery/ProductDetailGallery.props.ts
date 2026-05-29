import { ProductDetailed } from '../../model/types';

export interface ProductDetailGalleryProps {
  product: ProductDetailed;
  favoriteToggle?: React.ReactNode
}