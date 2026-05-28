import { productCardSchema } from '@/entities/product';
import { z } from 'zod';

export const cartProductSchema = z.lazy(() =>
  productCardSchema
    .omit({
      id: true,
      rating: true,
      reviews_count: true,
      price: true,
      is_new: true,
      is_best_seller: true,
      is_special_offer: true,
      category_id: true,
      is_favorite: true,
      currency: true,
    })
    .extend({
      product_id: z.number(),
      unit_price: z.number(),
    })
);

export const cartItemSchema = z.object({
  product_id: z.number(),
  name: z.string(),
  quantity: z.number().default(0),
  unit_price: z.number().default(0),
  line_total: z.number().default(0),
  final_line_total: z.number().default(0),
  image: z.string(),
  old_price: z.number().nullable().default(0),
  has_discount: z.boolean().default(false),
  discount_percent: z.number().nullable().default(0),
  promo_applied: z.boolean().default(false),
  promo_discount_amount: z.number().default(0),
  stock: z.number().default(0),
  is_available: z.boolean().default(true),
  is_critical_stock: z.boolean().default(true),
  availability_status: z.string(),
  can_checkout: z.boolean().default(true),
  is_problem: z.boolean().default(true),
  problem_code: z.string().nullable(),
  problem_message: z.string().nullable(),
  product: cartProductSchema,
});

export const cartItemsSchema = z.array(cartItemSchema);

export const cartSummarySchema = z.object({
  success: z.boolean().default(true),
  cart_items: cartItemsSchema,
  total_items: z.number().nullable().default(0),
  subtotal_amount: z.number().nullable().default(0),
  discount_amount: z.number().nullable().default(0),
  promo_discount_amount: z.number().nullable().default(0),
  total_amount: z.number().nullable().default(0),
  promo_code: z.string().nullable(),
  promo_status: z.string().nullable(),
  promo_message: z.string().nullable(),
  promo_applicable: z.boolean().nullable().default(true),
  summary: z.object({
    total_items: z.number().nullable().default(0),
    subtotal_amount: z.number().nullable().default(0),
    discount_amount: z.number().nullable().default(0),
    promo_discount_amount: z.number().nullable().default(0),
    total_amount: z.number().nullable().default(0),
    is_empty: z.boolean().nullable().default(true),
  }),
  message: z.string().nullable(),
});

export type CartItem = z.infer<typeof cartItemSchema>;
export type CartSummary = z.infer<typeof cartSummarySchema>;
