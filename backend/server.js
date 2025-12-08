import express, { json } from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import DB from "./db/db.js";
import router from "./routes/user.routes.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(json());
app.use(cookieParser());

const PORT = process.env.PORT;
app.use("/api/auth", router);

app.get("/", (req, res) => {
  res.status(200).send("Api works");
});

app.listen(PORT, () => {
  console.log(`Port is Running on ${PORT}`);
  DB();
});
