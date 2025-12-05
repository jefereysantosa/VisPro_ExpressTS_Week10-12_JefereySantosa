import { prismaClient } from "../utils/database-util"
import { CreateCustomerRequest, UpdateCustomerRequest, CustomerResponse } from "../models/customer-model"
import { ResponseError } from "../error/response-error"

export class CustomerService {
    static async createCustomer(req: CreateCustomerRequest): Promise<CustomerResponse> {
        const customer = await prismaClient.customer.create({
            data: {
                name: req.name,
                phone: req.phone,
            },
        })
        return customer
    }

    static async getCustomerById(id: number): Promise<CustomerResponse> {
        const customer = await prismaClient.customer.findUnique({
            where: { id },
        })
        if (!customer) {
            throw new ResponseError(404, "Customer not found")
        }
        return customer
    }

    static async getAllCustomers(): Promise<CustomerResponse[]> {
        return await prismaClient.customer.findMany()
    }

    static async updateCustomer(id: number, req: UpdateCustomerRequest): Promise<CustomerResponse> {
        await this.getCustomerById(id)

        const customer = await prismaClient.customer.update({
            where: { id },
            data: {
                name: req.name,
                phone: req.phone,
            },
        })
        return customer
    }

    static async deleteCustomer(id: number): Promise<void> {
        await this.getCustomerById(id)

        await prismaClient.customer.delete({
            where: { id },
        })
    }
}
