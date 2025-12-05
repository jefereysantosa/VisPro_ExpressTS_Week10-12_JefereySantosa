import { PrismaClient } from "../generated/prisma/client"

const prisma = new PrismaClient()

async function main() {
    // Delete existing data
    await prisma.order.deleteMany()
    await prisma.customerRestaurant.deleteMany()
    await prisma.customer.deleteMany()
    await prisma.restaurant.deleteMany()

    // Create customers
    const customer1 = await prisma.customer.create({
        data: {
            name: "John Doe",
            phone: "08123456789",
        },
    })

    const customer2 = await prisma.customer.create({
        data: {
            name: "Jane Smith",
            phone: "08987654321",
        },
    })

    const customer3 = await prisma.customer.create({
        data: {
            name: "Bob Johnson",
            phone: "08567890123",
        },
    })

    console.log("Created customers:", { customer1, customer2, customer3 })

    // Create restaurants
    const restaurant1 = await prisma.restaurant.create({
        data: {
            name: "Pizza Paradise",
            description: "Delicious Italian pizzas and pasta",
            isOpen: true,
        },
    })

    const restaurant2 = await prisma.restaurant.create({
        data: {
            name: "Burger Kingdom",
            description: "Premium burgers and fries",
            isOpen: true,
        },
    })

    const restaurant3 = await prisma.restaurant.create({
        data: {
            name: "Sushi Spot",
            description: "Fresh Japanese sushi and ramen",
            isOpen: false,
        },
    })

    console.log("Created restaurants:", { restaurant1, restaurant2, restaurant3 })

    // Create customer-restaurant relationships
    await prisma.customerRestaurant.create({
        data: {
            customerId: customer1.id,
            restaurantId: restaurant1.id,
        },
    })

    await prisma.customerRestaurant.create({
        data: {
            customerId: customer1.id,
            restaurantId: restaurant2.id,
        },
    })

    await prisma.customerRestaurant.create({
        data: {
            customerId: customer2.id,
            restaurantId: restaurant2.id,
        },
    })

    await prisma.customerRestaurant.create({
        data: {
            customerId: customer2.id,
            restaurantId: restaurant3.id,
        },
    })

    await prisma.customerRestaurant.create({
        data: {
            customerId: customer3.id,
            restaurantId: restaurant1.id,
        },
    })

    await prisma.customerRestaurant.create({
        data: {
            customerId: customer3.id,
            restaurantId: restaurant3.id,
        },
    })

    console.log("Created customer-restaurant relationships")

    // Create orders
    const now = new Date()

    // Order 1: John from Pizza Paradise (2 items)
    const order1 = await prisma.order.create({
        data: {
            customerId: customer1.id,
            restaurantId: restaurant1.id,
            itemAmount: 2,
            estimatedArrival: new Date(now.getTime() + 30 * 60000), // 2*10 + 10 = 30 minutes
        },
    })

    // Order 2: Jane from Burger Kingdom (1 item)
    const order2 = await prisma.order.create({
        data: {
            customerId: customer2.id,
            restaurantId: restaurant2.id,
            itemAmount: 1,
            estimatedArrival: new Date(now.getTime() + 20 * 60000), // 1*10 + 10 = 20 minutes
        },
    })

    // Order 3: Bob from Pizza Paradise (3 items)
    const order3 = await prisma.order.create({
        data: {
            customerId: customer3.id,
            restaurantId: restaurant1.id,
            itemAmount: 3,
            estimatedArrival: new Date(now.getTime() + 40 * 60000), // 3*10 + 10 = 40 minutes
        },
    })

    // Order 4: John from Burger Kingdom (4 items)
    const order4 = await prisma.order.create({
        data: {
            customerId: customer1.id,
            restaurantId: restaurant2.id,
            itemAmount: 4,
            estimatedArrival: new Date(now.getTime() + 50 * 60000), // 4*10 + 10 = 50 minutes
        },
    })

    // Order 5: Jane from Sushi Spot (2 items)
    const order5 = await prisma.order.create({
        data: {
            customerId: customer2.id,
            restaurantId: restaurant3.id,
            itemAmount: 2,
            estimatedArrival: new Date(now.getTime() + 30 * 60000), // 2*10 + 10 = 30 minutes
        },
    })

    console.log("Created orders:", { order1, order2, order3, order4, order5 })

    console.log("Seeding completed successfully!")
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
