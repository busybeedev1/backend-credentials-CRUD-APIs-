import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/products", productRoutes);
app.use(cors());

mongoose
  .connect(process.env.DATABASE_URL)
  .then(() => {
    console.log("Database Connected");

    app.listen(process.env.PORT, () => {
      console.log("Server is up and running");
    });
  })
  .catch((err) => console.log(err));