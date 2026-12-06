import express from 'express';
import cors from "cors";
import dotenv from "dotenv";

import notesRoute from "./routes/notesRoute.js";
import { connectDB } from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000


//middleware
app.use(cors({
    origin:"http://localhost:5173",
})
); 
app.use(express.json()); // this middleware will parse JSON bodies: req.body
app.use(rateLimiter);


//our simple custom middleware
//app.use((req, res, next) => {
//    console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//    next();
//})


app.use("/api/notes", notesRoute);
//app.use("/api/v1/products", productRouteV1);

connectDB().then(()=> {
    app.listen(PORT, () => {
        console.log("Server is running on PORT:", PORT);
    });
});