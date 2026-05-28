import app from "./src/app.js";
import { configDotenv } from "dotenv";
import connectDB from "./src/config/db.js";
configDotenv()
await connectDB()


const port = process.env.PORT || 4000

app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
    
})