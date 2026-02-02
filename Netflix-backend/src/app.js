import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { userroute } from "./Routes/UserRoutes.js";
import { movieroute } from "./Routes/MovieRoutes.js";
export const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());
app.use("/api/user", userroute);
app.use("/api/user", movieroute);
