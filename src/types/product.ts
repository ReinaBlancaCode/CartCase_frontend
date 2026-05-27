import z from 'zod';

// /catalog/products/{product_id}
export const productDetailedSchema = z.object({
  id: z.number(),
  name: z.string(),
  article: z.string(),
  short_description: z.string(),
  description: z.string(),
  manufacturer_country: z.string(),
  rating: z.number(),
  reviews_count: z.number(),
  price: z.number(),
  old_price: z.number().nullable(),
  has_discount: z.boolean(),
  discount_percent: z.number().nullable(),
  images: z.array(z.string()),
  stock: z.number(),
  is_available: z.boolean(),
  is_critical_stock: z.boolean(),
  is_new: z.boolean(),
  is_best_seller: z.boolean(),
  is_special_offer: z.boolean(),
  category_id: z.number(),
  is_favorite: z.boolean(),
  breadcrumbs: z.array(
    z.object({
      id: z.number(),
      name: z.string(),
      slug: z.string().nullable(),
    })
  ),
});

export type ProductDetailed = z.infer<typeof productDetailedSchema>;
export type ProductResponse = ProductDetailed;

export const productCardSchema = productDetailedSchema
  .omit({
    article: true,
    short_description: true,
    description: true,
    manufacturer_country: true,
    images: true,
    breadcrumbs: true,
  })
  .extend({
    currency: z.string(),
    image: z.string(),
    discount_percent: z.number().nullable(),
  });

export type ProductCard = z.infer<typeof productCardSchema>;

// /catalog/products
export const productCardListSchema = z.array(productCardSchema);
export type ProductCardList = z.infer<typeof productCardListSchema>;
export type ProductCardListResponse = ProductCardList;


