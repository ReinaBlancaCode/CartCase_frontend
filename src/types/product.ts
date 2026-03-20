import z from "zod";

export const ProductSchema = z.object({
    id: z.string(),
    name: z.string(),
    type:z.string(),
     article: z.string(),
    price: z.object(
        {
            new: z.number(),
            old: z.number().nullable(),
            currency: z.string()
        }
    ),
    rating: z.number(),
      reviewsCount: z.number(), 
    stock: z.number(), 
    manufacturerCountry: z.string(), 
    deliveryDays: z.string(), 
    thumbnail: z.string(),
    images: z.array(z.string()),
    descriptionShort: z.string(),
    descriptionFull: z.string(),
    isAvailable: z.boolean(),
    isDiscounted: z.boolean(),
    discountNumber:z.number().optional()
})

export type Product = z.infer<typeof ProductSchema>
