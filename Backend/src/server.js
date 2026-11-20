import express from 'express';
import notesRoute from "./routes/notesRoute.js";
import { connectDB } from './config/db.js';
import dotenv from "dotenv";


const app = express();

dotenv.config();
connectDB();
app.use("/api/notes", notesRoute);
//app.use("/api/v1/products", productRouteV1);


app.listen(3000, () => {
    console.log("Server is running at port number 3000");
})