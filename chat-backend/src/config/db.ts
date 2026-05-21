import mongoose from "mongoose";

const connectDB = async () => {
    try {
        console.log("ENV CHECK:", process.env.MONGO_URI)

        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing in .env")
        }
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MongoDB connected")
    } catch (error) {
        console.log("DB error:", error)
    }
}

export default connectDB