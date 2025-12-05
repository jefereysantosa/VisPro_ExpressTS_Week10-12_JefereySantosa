export interface CreateCustomerRequest {
    name: string
    phone: string
}

export interface UpdateCustomerRequest {
    name?: string
    phone?: string
}

export interface CustomerResponse {
    id: number
    name: string
    phone: string
    createdAt: Date
    updatedAt: Date
}
