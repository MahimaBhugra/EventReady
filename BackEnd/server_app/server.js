import cors from "cors"; //for resource sharing
import express from "express";
import dbConnect from "./database/dbConnection.js";
import commonRoute from "./router/common_router.js";
import userRoute from "./router/user_router.js";
import adminRoute from "./router/admin_router.js";
import path from "path"
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const serverApp=express()//it will return a reference of express method imported from express and store it in serverApp
const PORT_NUMBER=4000

//database connection code here

dbConnect()



serverApp.use(express.json()) // middleware 
serverApp.use(cors())//to work with frontend and backend(use it before routes)
serverApp.use(express.static("public"))//to tell the server that all docs will be in this folder and sub folders

serverApp.use("/",commonRoute)
serverApp.use("/user",userRoute)
// serverApp.use("/Register",userRoute)
serverApp.use("/admin",adminRoute)
serverApp.use("/uploads",express.static(path.join(__dirname,'uploads')))


serverApp.listen(PORT_NUMBER,()=>{//listen accepts two parameters one port number and one callback
    console.log(`server is running on http://localhost:${PORT_NUMBER}`)
})