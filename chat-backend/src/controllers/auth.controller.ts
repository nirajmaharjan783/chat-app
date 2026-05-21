import User from "../models/User"
import bcrypt from "bcrypt"
import { Request, Response } from "express"
import jwt from "jsonwebtoken"

export const register = async (req: Request, res: Response) => {

    const { name, email, password } = req.body

    const existingUser = await User.findOne({ email })

    if (existingUser) {
        return res.status(400).json({ message: "user already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    })
    res.status(201).json({
        success: true,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            createdAt: user.createdAt
        }
    })
}

export const login = async (req: Request, res: Response) => {

    const { email, password } = req.body

    const user = await User.findOne({ email })

    if (!user) {
        return res.status(404).json({ message: "User not found" })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" })
    }

    const token = jwt.sign(
        {
            id: user._id,
            name: user.name,
            email: user.email
        },
        process.env.JWT_SECRET as string,
        { expiresIn: "7d" }
    )

    res.json({ token, user })
}