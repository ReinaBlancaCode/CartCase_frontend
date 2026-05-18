import z from 'zod';

// /catalog/products/{product_id}
export const productSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.string().optional(),
  article: z.string().optional(),
  price: z.object({
    new: z.number(),
    old: z.number(),
    currency: z.string(),
  }),
  rating: z.number(),
  reviewsCount: z.number().optional(),
  stock: z.number(),
  manufacturerCountry: z.string().optional(),
  deliveryDays: z.string().optional(),
  thumbnail: z.string().optional(),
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
