import express from 'express'
import { UserController } from '../controllers/user-controller'
import { CustomerController } from '../controllers/customer-controller'
import { RestaurantController } from '../controllers/restaurant-controller'
import { OrderController } from '../controllers/order-controller'

export const publicRouter = express.Router()

// User routes
publicRouter.post("/register", UserController.register)
publicRouter.post("/login", UserController.login)

// Customer routes
publicRouter.post("/customers", CustomerController.create)
publicRouter.get("/customers", CustomerController.getAll)
publicRouter.get("/customers/:id", CustomerController.get)
publicRouter.put("/customers/:id", CustomerController.update)
publicRouter.delete("/customers/:id", CustomerController.delete)

// Restaurant routes
publicRouter.post("/restaurants", RestaurantController.create)
publicRouter.get("/restaurants", RestaurantController.getAll)
publicRouter.get("/restaurants/opened", RestaurantController.getOpened)
publicRouter.get("/restaurants/closed", RestaurantController.getClosed)
publicRouter.get("/restaurants/:id", RestaurantController.get)
publicRouter.put("/restaurants/:id", RestaurantController.update)
publicRouter.delete("/restaurants/:id", RestaurantController.delete)

// Order routes
publicRouter.post("/orders", OrderController.create)
publicRouter.get("/orders", OrderController.getAll)
publicRouter.get("/orders/:id", OrderController.get)
publicRouter.get("/orders/by-customer/:customerId", OrderController.getByCustomer)
publicRouter.get("/orders/by-restaurant/:restaurantId", OrderController.getByRestaurant)