import { z, ZodType } from "zod"

export class OrderValidation {
    static readonly CREATE_ORDER: ZodType = z.object({
        customerId: z.number().int().positive(),
        restaurantId: z.number().int().positive(),
        itemAmount: z.number().int().positive(),
    })
}
