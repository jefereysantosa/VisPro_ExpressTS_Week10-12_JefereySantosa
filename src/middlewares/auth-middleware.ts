import { Response, Request, NextFunction } from "express"
import { ResponseError } from "../error/response-error"
import { verifyToken } from "../utils/jwt-util"

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.get("Authorization")

        if (!token) {
            throw new ResponseError(401, "Token is required")
        }

        const payload = verifyToken(token)

        res.locals.user = payload
        next()
    } catch (error) {
        next(error)
    }
}
