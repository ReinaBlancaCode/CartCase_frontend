import z from 'zod';

// /catalog/products/{product_id}
export const productSchema = z.object({
  id: z.number(),
  name: z.string(),
  article: z.string(),
  short_description: z.string(),
  description: z.string(),
  manufacturer_country: z.string(),
  rating: z.number().nullable(),
  reviews_count: z.number().nullable(),
  price: z.number(),
  old_price: z.number().nullable(),
  has_discount: z.boolean(),
  images: z.array(z.string()),
  stock: z.number(),
  is_available: z.boolean(),
  is_critical_stock: z.boolean(),
  is_new: z.boolean(),
  is_best_seller: z.boolean(),
  is_special_offer: z.boolean(),
  category_id: z.number(),
});

export type Product = z.infer<typeof productSchema> & { favorite: boolean };

// /catalog/products
export const productListSchema = z.array(
  productSchema
    .omit({
      article: true,
      short_description: true,
      description: true,
      manufacturer_country: true,
      images: true,
    })
    .extend({
      currency: z.string(),
      image: z.string(),
    })
);

export type ProductList = z.infer<typeof productListSchema>;
