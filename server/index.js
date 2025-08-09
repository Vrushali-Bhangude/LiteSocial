import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from "cors";
import session from "express-session";
import cookieParser from "cookie-parser";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(cors({
    origin: [],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true
}))
app.use(cookieParser())
app.use(session({
    secret: process.env.SESSION_SECRECT,
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true
    }
}))


//config...
import connectdb from './config/connectdb.config.js';

//controllers
import { signUp, login } from './controller/auth.controller.js';




app.post("/api/signup", signUp); 
app.post("/api/login",login)



app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    connectdb();
})