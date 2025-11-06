//! IMPORTS
import dotenv from 'dotenv';
import express from 'express';
import bodyParser from 'body-parser';
import { connectDB } from './config/db.js';
import fileUpload from 'express-fileupload';
import userRoutes from './routes/user.routes.js';
import vedioRoutes from './routes/vedio.routes.js';
import commentRoutes from "./routes/comment.routes.js";


//! DOTENV CONFIGURATION
dotenv.config();


//! EXPRESS APP INITIALIZATION
const app = express();
const PORT = process.env.PORT;


//! MONGODB CONNECTION
connectDB();


//! MIDDLEWARE
app.use(bodyParser.json());
app.use(fileUpload({
        useTempFiles: true,
        tempFileDir: '/tmp/',
    })
);


//! ROUTING
//      BaseURL:    ,  Route File:
app.use("/api/v1/user" , userRoutes);
app.use("/api/v1/video" , vedioRoutes);
app.use("/api/v1/comment" , commentRoutes);


//! SERVER START
app.listen(PORT, () => console.log(`Server is running on port https://localhots:${PORT}`));