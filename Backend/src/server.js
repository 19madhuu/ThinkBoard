import express from 'express';
import notesRoute from "./routes/notesRoute.js";
import { connectDB } from './config/db.js';
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000

connectDB();

//middleware
app.use(express.json());


app.use("/api/notes", notesRoute);
//app.use("/api/v1/products", productRouteV1);


app.listen(PORT, () => {
    console.log("Server is running on PORT:", PORT);
})