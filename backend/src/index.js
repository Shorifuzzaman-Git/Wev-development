import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";
import { webcrypto } from "crypto";

if (typeof globalThis.crypto === "undefined") {
    globalThis.crypto = webcrypto;
}

dotenv.config({
    path:'./.env'
});

const startServer=async()=>{
    try{
        await connectDB();

        app.on("error",(error)=>{
            console.error("Error occurred:", error);
        });

        app.listen(process.env.PORT|| 4000,()=>{
            console.log(`Server is running on port ${process.env.PORT|| 8000}`);
        })
    }catch(error){
        console.error("Error occurred while starting the server:", error);
    }
}

startServer();
