import { z, ZodType } from "zod"

export class RestaurantValidation {
    static readonly CREATE_RESTAURANT: ZodType = z.object({
        name: z.string().min(1).max(100),
        description: z.string().min(1),
    })

    static readonly UPDATE_RESTAURANT: ZodType = z.object({
        name: z.string().min(1).max(100).optional(),
        description: z.string().min(1).optional(),
        isOpen: z.boolean().optional(),
    })
}
