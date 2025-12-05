import { Response, Request, NextFunction } from "express"
import { UserService } from "../services/user-service"
import { UserValidation } from "../validations/user-validation"
import { Validation } from "../validations/validation"

export class UserController {
    static async register(req: Request, res: Response, next: NextFunction) {
        try {
            const body = Validation.validate(UserValidation.REGISTER, req.body)
            const result = await UserService.register(body)
            res.status(201).json({
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }

    static async login(req: Request, res: Response, next: NextFunction) {
        try {
            const body = Validation.validate(UserValidation.LOGIN, req.body)
            const result = await UserService.login(body)
            res.status(200).json({
                data: result,
            })
        } catch (error) {
            next(error)
        }
    }
}
