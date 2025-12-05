import { prismaClient } from "../utils/database-util"
import { CreateRestaurantRequest, UpdateRestaurantRequest, RestaurantResponse } from "../models/restaurant-model"
import { ResponseError } from "../error/response-error"

export class RestaurantService {
    static async createRestaurant(req: CreateRestaurantRequest): Promise<RestaurantResponse> {
        const restaurant = await prismaClient.restaurant.create({
            data: {
                name: req.name,
                description: req.description,
                isOpen: true,
            },
        })
        return restaurant
    }

    static async getRestaurantById(id: number): Promise<RestaurantResponse> {
        const restaurant = await prismaClient.restaurant.findUnique({
            where: { id },
        })
        if (!restaurant) {
            throw new ResponseError(404, "Restaurant not found")
        }
        return restaurant
    }

    static async getAllRestaurants(): Promise<RestaurantResponse[]> {
        return await prismaClient.restaurant.findMany()
    }

    static async getOpenedRestaurants(): Promise<RestaurantResponse[]> {
        return await prismaClient.restaurant.findMany({
            where: { isOpen: true },
        })
    }

    static async getClosedRestaurants(): Promise<RestaurantResponse[]> {
        return await prismaClient.restaurant.findMany({
            where: { isOpen: false },
        })
    }

    static async updateRestaurant(id: number, req: UpdateRestaurantRequest): Promise<RestaurantResponse> {
        await this.getRestaurantById(id)

        const restaurant = await prismaClient.restaurant.update({
            where: { id },
            data: {
                name: req.name,
                description: req.description,
                isOpen: req.isOpen,
            },
        })
        return restaurant
    }

    static async deleteRestaurant(id: number): Promise<void> {
        await this.getRestaurantById(id)

        await prismaClient.restaurant.delete({
            where: { id },
        })
    }
}
