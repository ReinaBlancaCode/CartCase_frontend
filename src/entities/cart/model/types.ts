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
  has_discount: z.boolean().default(false),
  discount_percent: z.number().nullable(),
  stock: z.number(),
  is_available: z.boolean().default(true),
  is_critical_stock: z.boolean().default(false),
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
  is_critical_stock: z.boolean().default(false),
  is_favorite: z.boolean().default(false),
  availability_status: z.string(),
  can_checkout: z.boolean().default(true),
  is_problem: z.boolean().default(false),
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
    is_empty: z.boolean().default(true),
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

// Схема для категорий внутри промокода
const promoCategorySchema = z.object({
  id: z.number(),
  name: z.string(),
});

// Схема для одного промокода (PromoCodeItemResponse)
const promoCodeItemSchema = z.object({
  code: z.string(),
  description: z.string().nullable(),
  discount_type: z.enum(['percent', 'fixed']),
  discount_value: z.number(),
  discount_label: z.string(),
  min_order_amount: z.number().nullable(),
  active_until: z.string().nullable(), // даты обычно приходят строкой (например, "2026-07-31")
  scope_type: z.enum(['order', 'category']),
  categories: z.array(promoCategorySchema),
  is_applied: z.boolean(),
  can_apply: z.boolean(),
  discount_amount: z.number(),
  status: z
    .enum(['applicable', 'applied', 'conditions_not_met', 'blocked_by_active_promo'])
    .or(z.string()),
  message: z.string().nullable(),
});

// Финальная схема ответа бэкенда (PromoCodeListResponse)
export const promoCodeListResponseSchema = z.object({
  promo_codes: z.array(promoCodeItemSchema),
});

export type CartItem = z.infer<typeof cartItemSchema>;
export type CartSummary = z.infer<typeof cartSummarySchema>;
