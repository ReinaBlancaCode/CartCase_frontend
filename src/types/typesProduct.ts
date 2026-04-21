export type Product = {
  id: string;
  name: string;
  price: number;
  old_price: number | null;
  currency: 'RUB';
  type?: string;
  article?: string;
  rating?: number;
  reviewsCount?: number;
  stock: number;
  manufacturerCountry?: string;
  deliveryDays?: string;
  thumbnail?: string;
  image: string;
  descriptionShort?: string;
  descriptionFull?: string;
  isDiscounted?: boolean;
  is_available: boolean;
  is_critical_stock: boolean;
  category_id: number;
};

// Типизация
export interface ProductDetailsProps {
  productId: string;
  products: Product[];
}