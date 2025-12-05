export interface CreateOrderRequest {
    customerId: number
    restaurantId: number
    itemAmount: number
}

export interface OrderResponse {
    id: number
    customerId: number
    restaurantId: number
    itemAmount: number
    estimatedArrival: Date
    createdAt: Date
    updatedAt: Date
}

export interface OrderDetailResponse extends OrderResponse {
    customer?: {
        id: number
        name: string
        phone: string
    }
    restaurant?: {
        id: number
        name: string
        description: string
        isOpen: boolean
    }
}
