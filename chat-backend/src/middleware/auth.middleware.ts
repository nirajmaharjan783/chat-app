import jwt from "jsonwebtoken"
import { Request, Response, NextFunction } from "express"

export const authMiddleWare = async (req: Request & { user?: any }, res: Response, next: NextFunction) => {

    const bearerToken = req.headers.authorization

    if (!bearerToken) {
        return res.status(401).json({ message: "Not found, unauthorized" })
    }
    try {
        const token = bearerToken.split(" ")[1]

        const decoded = jwt.verify(token, process.env.JWT_SECRET as string)

        req.user = decoded

        next()

    } catch (error) {
        return res.status(401).json({ message: "Invalid json" })
    }
}
