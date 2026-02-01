import mongoose from "mongoose"
export const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb Connected")
    } catch (error) {
        console.error("Error Connecting to the DataBase", error)
        process.exit(1)  // where 1 means exit with faliure if 0  the success
    }
}