import express from "express";
import authroutes from './routes/auth.route.js';
import dotenv from 'dotenv';
import movieroutes from './routes/movie.route.js';
import mongoose from "mongoose";
dotenv.config();
const app = express();

let PORT = process.env.PORT || 3000;

const conn = await mongoose.connect(process.env.MONGO_URI);
if(conn.connection.readyState === 1){ 
    console.log("MongoDB connected");
}
app.use(express.json());
app.use('/api/v1/auth', authroutes);
app.use('/api/v1/movie', movieroutes);

app.listen(PORT , () =>{
    console.log("server is running on port ",PORT);
    
})