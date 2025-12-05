import { prismaClient } from "../utils/database-util"
import { RegisterUserRequest, LoginUserRequest, UserResponse } from "../models/user-model"
import { ResponseError } from "../error/response-error"
import bcrypt from "bcrypt"

export class UserService {
    static async register(req: RegisterUserRequest): Promise<UserResponse> {
        const userExists = await prismaClient.user.findUnique({
            where: { email: req.email },
        })

        if (userExists) {
            throw new ResponseError(400, "Email already registered")
        }

        const hashedPassword = await bcrypt.hash(req.password, 10)

        const user = await prismaClient.user.create({
            data: {
                username: req.username,
                email: req.email,
                password: hashedPassword,
            },
        })

        return {
            id: user.id,
            username: user.username,
            email: user.email,
        }
    }

    static async login(req: LoginUserRequest): Promise<{ token: string; user: UserResponse }> {
        const user = await prismaClient.user.findUnique({
            where: { email: req.email },
        })

        if (!user) {
            throw new ResponseError(401, "Email or password is incorrect")
        }

        const isPasswordValid = await bcrypt.compare(req.password, user.password)

        if (!isPasswordValid) {
            throw new ResponseError(401, "Email or password is incorrect")
        }

        const { generateToken } = await import("../utils/jwt-util")
        const token = generateToken({
            id: user.id,
            username: user.username,
            email: user.email,
        })

        return {
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
            },
        }
    }
}
