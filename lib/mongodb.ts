import mongoose from "mongoose";

export const connectMongoDB = async () => {
    try {
        //ใส่ ! เพื่อยืนยันว่ามีอยู่จริง ไม่เป็น undifined
        await mongoose.connect(process.env.MONGODB_URI!);
        console.log("Connected to MongoDB")
    }catch(error) {
        console.log("Error connecting to MongoDB", error)
    }
}