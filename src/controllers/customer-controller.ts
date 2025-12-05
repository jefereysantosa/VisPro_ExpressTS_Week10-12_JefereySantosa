import { Response, Request, NextFunction } from "express"
import { CustomerService } from "../services/customer-service"
import { CustomerValidation } from "../validations/customer-validation"
import { Validation } from "../validations/validation"

export class CustomerController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const body = Validation.validate(CustomerValidation.CREATE_CUSTOMER, req.body)
            const result = await CustomerService.createCustomer(body)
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
            const result = await CustomerService.getCustomerById(id)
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
            const result = await CustomerService.getAllCustomers()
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
            const body = Validation.validate(CustomerValidation.UPDATE_CUSTOMER, req.body)
            const result = await CustomerService.updateCustomer(id, body)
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
            await CustomerService.deleteCustomer(id)
            res.status(200).json({
                success: true,
                data: "Customer deleted successfully",
            })
        } catch (error) {
            next(error)
        }
    }
}
