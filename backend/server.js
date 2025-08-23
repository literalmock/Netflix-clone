import express from "express";
import authroutes from './routes/auth.route.js';
import dotenv from 'dotenv';
import movieroutes from './routes/movie.route.js';
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import { protectRoute } from "./middleware/protectRoute.js";
import cors from 'cors';
const app = express();
dotenv.config();

let PORT = process.env.PORT || 3000;
const conn = await mongoose.connect(process.env.MONGO_URI);
if(conn.connection.readyState === 1){
    console.log("MongoDB connected");
}
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use('/api/v1/auth', authroutes);
app.use('/api/v1/movies' ,protectRoute, movieroutes);

app.listen(PORT , () =>{
    console.log("server is running on port ",PORT);
    
})