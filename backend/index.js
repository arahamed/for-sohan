import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import connectDB from './config/bd.js';
import userRoutes from './routes/userRoutes.js';
import cardRoutes from './routes/cardRoutes.js';


const app = express();
const PORT = 5000;
dotenv.config();
connectDB();


app.use(cors());
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser());


app.use("/api/user", userRoutes);
app.use("/api/card", cardRoutes);




app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});