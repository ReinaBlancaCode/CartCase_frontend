export type Product = {
  id: string
  name: string
  type: string
  article: string
  price: {
    new: number
    old: number | null
    currency: string
  }
  rating: number
  reviewsCount: number
  stock: number
  manufacturerCountry: string
  deliveryDays: string
  thumbnail: string
  images: string[]
  descriptionShort: string
  descriptionFull: string
  isAvailable: boolean
  isDiscounted: boolean
}

// Типизация
export interface ProductDetailsProps {
  productId: string;
  products: Product[];
}