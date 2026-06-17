import { z } from 'zod';

const cartProductBreadcrumbSchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string().nullable(),
});

export const cartProductSchema = z.object({
  product_id: z.number(),
  name: z.string(),
  image: z.string().nullable(),
  unit_price: z.number(),
  old_price: z.number().nullable(),
  has_discount: z.boolean(),
  discount_percent: z.number().nullable(),
  stock: z.number(),
  is_available: z.boolean(),
  is_critical_stock: z.boolean(),
  category_id: z.number().nullable(),
  breadcrumbs: z.array(cartProductBreadcrumbSchema),
});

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
  is_favorite: z.boolean(),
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
  base_subtotal_amount: z.number().nullable().default(0),
  subtotal_amount: z.number().nullable().default(0),
  product_discount_amount: z.number().nullable().default(0),
  discount_amount: z.number().nullable().default(0),
  promo_discount_amount: z.number().nullable().default(0),
  total_amount: z.number().nullable().default(0),
  promo_code: z.string().nullable(),
  promo_status: z.string().nullable(),
  promo_message: z.string().nullable(),
  promo_applicable: z.boolean().nullable().default(true),
  summary: z.object({
    total_items: z.number().nullable().default(0),
    base_subtotal_amount: z.number().nullable().default(0),
    subtotal_amount: z.number().nullable().default(0),
    product_discount_amount: z.number().nullable().default(0),
    discount_amount: z.number().nullable().default(0),
    promo_discount_amount: z.number().nullable().default(0),
    total_amount: z.number().nullable().default(0),
    is_empty: z.boolean().nullable().default(true),
  }),
  message: z.string().nullable(),
});

export const orderResponseItemSchema = cartItemSchema
  .omit({
    name: true,
    image: true,
    old_price: true,
    has_discount: true,
    discount_percent: true,
    stock: true,
    is_available: true,
    is_critical_stock: true,
    availability_status: true,
    can_checkout: true,
    is_problem: true,
    problem_code: true,
    problem_message: true,
    product: true,
  })
  .extend({
    product_name: z.string(),
    price: z.number(),
  });

export const orderResponseSchema = z.object({
  success: z.boolean().default(true),
  message: z.string().nullable(),
  id: z.number().nullable(),
  subtotal_amount: z.number().nullable().default(0),
  discount_amount: z.number().nullable().default(0),
  promo_discount_amount: z.number().nullable().default(0),
  total_amount: z.number().nullable().default(0),
  promo_code: z.string().nullable(),
  promo_status: z.string().nullable(),
  promo_message: z.string().nullable(),
  promo_applicable: z.boolean().nullable().default(true),
  promo_applied: z.boolean().default(false),
  currency: z.string().nullable(),
  created_at: z.string().nullable(),
  items: orderResponseItemSchema.array(),
});

export type CartItem = z.infer<typeof cartItemSchema>;
export type CartSummary = z.infer<typeof cartSummarySchema>;
