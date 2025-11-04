//! IMPORTS
import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import userRoutes from './routes/user.routes.js';


//! DOTENV CONFIGURATION
dotenv.config();


//! EXPRESS APP INITIALIZATION
const app = express();
const PORT = process.env.PORT;


//! MIDDLEWARE
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


//! MONGODB CONNECTION
connectDB();


//! ROUTING
//      BaseURL:    ,  Route File:
app.use("/api/users", userRoutes);


//! SERVER START
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));