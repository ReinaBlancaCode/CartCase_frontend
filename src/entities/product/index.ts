//ui
export { ProductCardShort } from './ui/ProductCardShort/ProductCardShort';
export { ProductDetailDescription } from './ui/ProductDetailDescription/ProductDetailDescription';
export { ProductDetailGallery } from './ui/ProductDetailGallery/ProductDetailGallery';
export { ProductDetailHeader } from './ui/ProductDetailHeader/ProductDetailHeader';
export { ProductDetailPrice } from './ui/ProductDetailPrice/ProductDetailPrice';
export { ProductDetailPurchasePanel } from './ui/ProductDetailPurchasePanel/ProductDetailPurchasePanel';
export { ProductDetailSummary } from './ui/ProductDetailSummary/ProductDetailSummary';
export { ProductDetailTopBar } from './ui/ProductDetailTopBar/ProductDetailTopBar';
export { ProductGrid } from './ui/ProductGrid/ProductGrid';
export { ProductCard } from './ui/ProductCard/ProductCard';

//api
export { useProductDetailQuery } from './api/useProductDetailQuery';
export { useProductsQuery } from './api/useProductsQuery';
export { useSimilarProductsQuery } from './api/useSimilarProductsQuery';

//types
export {
  productCardListSchema,
  productCardSchema,
  productDetailedSchema,
  type ProductCard as ProductCardType,
  type ProductCardList,
  type ProductCardListResponse,
  type ProductDetailed,
  type ProductResponse,
} from './model/types';
