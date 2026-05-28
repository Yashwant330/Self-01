import mongoose from "mongoose";

async function connectDB() {
    try {
        await mongoose.connect("mongodb://localhost:27017/kodex")
        console.log("mongoDB conneceted");
        
    } catch (error) {
        console.log("Error in connecting Database");
        
    }
}
export default connectDB