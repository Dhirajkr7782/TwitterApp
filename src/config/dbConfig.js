import mongoose from "mongoose";
import { env } from "./serverConfig.js";

export default async function connectDB() {
    try{
        await mongoose.connect(env.MONGO_URI);
        console.log("connected to MongoDB");
        
    }   catch(error)
    {
        console.log("Fail to connect to MongoDB");
        console.log(error);
    }  




}