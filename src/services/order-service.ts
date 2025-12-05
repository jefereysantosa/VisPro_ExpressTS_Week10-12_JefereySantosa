import { prismaClient } from "../utils/database-util"
import { CreateOrderRequest, OrderResponse, OrderDetailResponse } from "../models/order-model"
import { ResponseError } from "../error/response-error"

export class OrderService {
    static calculateEstimatedArrival(itemAmount: number): Date {
        // 10 minutes per item + 10 minutes for delivery
        const estimatedMinutes = itemAmount * 10 + 10
        const now = new Date()
        return new Date(now.getTime() + estimatedMinutes * 60000)
    }

    static async createOrder(req: CreateOrderRequest): Promise<OrderDetailResponse> {
        // Validate customer exists
        const customer = await prismaClient.customer.findUnique({
            where: { id: req.customerId },
        })
        if (!customer) {
            throw new ResponseError(404, "Customer not found")
        }

        // Validate restaurant exists
        const restaurant = await prismaClient.restaurant.findUnique({
            where: { id: req.restaurantId },
        })
        if (!restaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }

        const estimatedArrival = this.calculateEstimatedArrival(req.itemAmount)

        const order = await prismaClient.order.create({
            data: {
                customerId: req.customerId,
                restaurantId: req.restaurantId,
                itemAmount: req.itemAmount,
                estimatedArrival,
            },
            include: {
                customer: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                    },
                },
                restaurant: {
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        isOpen: true,
                    },
                },
            },
        })

        return order as OrderDetailResponse
    }

    static async getOrderById(id: number): Promise<OrderDetailResponse> {
        const order = await prismaClient.order.findUnique({
            where: { id },
            include: {
                customer: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                    },
                },
                restaurant: {
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        isOpen: true,
                    },
                },
            },
        })
        if (!order) {
            throw new ResponseError(404, "Order not found")
        }
        return order as OrderDetailResponse
    }

    static async getAllOrders(): Promise<OrderDetailResponse[]> {
        return (await prismaClient.order.findMany({
            include: {
                customer: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                    },
                },
                restaurant: {
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        isOpen: true,
                    },
                },
            },
        })) as OrderDetailResponse[]
    }

    static async getOrdersByCustomer(customerId: number): Promise<OrderDetailResponse[]> {
        // Validate customer exists
        const customer = await prismaClient.customer.findUnique({
            where: { id: customerId },
        })
        if (!customer) {
            throw new ResponseError(404, "Customer not found")
        }

        return (await prismaClient.order.findMany({
            where: { customerId },
            include: {
                customer: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                    },
                },
                restaurant: {
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        isOpen: true,
                    },
                },
            },
        })) as OrderDetailResponse[]
    }

    static async getOrdersByRestaurant(restaurantId: number): Promise<OrderDetailResponse[]> {
        // Validate restaurant exists
        const restaurant = await prismaClient.restaurant.findUnique({
            where: { id: restaurantId },
        })
        if (!restaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }

        return (await prismaClient.order.findMany({
            where: { restaurantId },
            include: {
                customer: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                    },
                },
                restaurant: {
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        isOpen: true,
                    },
                },
            },
        })) as OrderDetailResponse[]
    }
}
