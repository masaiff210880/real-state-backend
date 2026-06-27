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
const allowedOrigins = [
  "https://react-state-frontend.vercel.app",
  "https://react-state-frontend.vercel.app/",
  "http://localhost:5173",
];

app.get("/", (_req, res) => {
  res.send("Welcome to the Lead Management API");
});

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser clients (no origin) and approved frontend domains.
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Not allowed by CORS"));
    },
  }),
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/api/v1", leadRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
