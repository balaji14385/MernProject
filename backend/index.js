import 'dotenv/config'
import express from "express";
import cors from "cors"
import cookieParser from "cookie-parser";
const app = express();
import conDB from "./db/config.js";
import { User } from "./models/user.model.js";
import { routers } from "./routers/userRoutes.js";
import {ApiError} from './utils/ApiError.js'

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin:'http://localhost:5173',
  methods:["GET","POST","PUT","PATCH","DELETE"],
  allowedHeaders:['Content-Type','Authorization',],
  credentials:true
}))
app.use(cookieParser())
app.use(routers)

app.use((error,req,res,next)=>{
  let message=error.message || "Something went Error"
  let statusCode=error.statusCode|| 500
  let errors=error.errors || [];
  res.status(statusCode).json({
     statusCode,
    "success":false,
    message,
    errors
  })
})
const PORT = process.env.PORT || 7070;
const connectionDB=async()=>{
  try {
    await conDB();
    app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
   });
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  } 
}
connectionDB();