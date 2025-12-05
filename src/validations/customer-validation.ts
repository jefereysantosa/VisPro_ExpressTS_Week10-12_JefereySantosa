import { z, ZodType } from "zod"

export class CustomerValidation {
    static readonly CREATE_CUSTOMER: ZodType = z.object({
        name: z.string().min(1).max(100),
        phone: z.string().min(1).max(20),
    })

    static readonly UPDATE_CUSTOMER: ZodType = z.object({
        name: z.string().min(1).max(100).optional(),
        phone: z.string().min(1).max(20).optional(),
    })
}
