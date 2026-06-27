import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "./config/db.js";
import leadRoutes from "./routes/lead.route.js";

const app = express();

dotenv.config();
connectDB();

const PORT = process.env.PORT || 3000;

app.get("/", (_req, res) => {
  res.send("Welcome to the Lead Management API");
});

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/api/v1", leadRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
