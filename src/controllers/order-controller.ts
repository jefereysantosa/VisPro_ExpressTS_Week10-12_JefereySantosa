import { Response, Request, NextFunction } from "express"
import { OrderService } from "../services/order-service"
import { Validation } from "../validations/validation"
import { z, ZodType } from "zod"

const CREATE_ORDER: ZodType = z.object({
    customerId: z.number().int().positive(),
    restaurantId: z.number().int().positive(),
    itemAmount: z.number().int().positive(),
})

export class OrderController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const body = Validation.validate(CREATE_ORDER, req.body)
            const result = await OrderService.createOrder(body)
            res.status(201).json({
                success: true,
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }

    static async get(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            const result = await OrderService.getOrderById(id)
            res.status(200).json({
                success: true,
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await OrderService.getAllOrders()
            res.status(200).json({
                success: true,
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getByCustomer(req: Request, res: Response, next: NextFunction) {
        try {
            const customerId = parseInt(req.params.customerId)
            const result = await OrderService.getOrdersByCustomer(customerId)
            res.status(200).json({
                success: true,
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getByRestaurant(req: Request, res: Response, next: NextFunction) {
        try {
            const restaurantId = parseInt(req.params.restaurantId)
            const result = await OrderService.getOrdersByRestaurant(restaurantId)
            res.status(200).json({
                success: true,
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }
}
