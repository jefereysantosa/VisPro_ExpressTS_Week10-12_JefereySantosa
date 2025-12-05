import { Response, Request, NextFunction } from "express"
import { RestaurantService } from "../services/restaurant-service"
import { RestaurantValidation } from "../validations/restaurant-validation"
import { Validation } from "../validations/validation"

export class RestaurantController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const body = Validation.validate(RestaurantValidation.CREATE_RESTAURANT, req.body)
            const result = await RestaurantService.createRestaurant(body)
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
            const result = await RestaurantService.getRestaurantById(id)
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
            const result = await RestaurantService.getAllRestaurants()
            res.status(200).json({
                success: true,
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getOpened(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await RestaurantService.getOpenedRestaurants()
            res.status(200).json({
                success: true,
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getClosed(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await RestaurantService.getClosedRestaurants()
            res.status(200).json({
                success: true,
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            const body = Validation.validate(RestaurantValidation.UPDATE_RESTAURANT, req.body)
            const result = await RestaurantService.updateRestaurant(id, body)
            res.status(200).json({
                success: true,
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }

    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const id = parseInt(req.params.id)
            await RestaurantService.deleteRestaurant(id)
            res.status(200).json({
                success: true,
                data: "Restaurant deleted successfully",
            })
        } catch (error) {
            next(error)
        }
    }
}
