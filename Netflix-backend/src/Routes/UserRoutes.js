import { Router } from "express";
import {
  Register,
  Login,
  Logout,
  getUserData,
} from "../Controllers/User.Controller.js";
import { Auth } from "../middlewere/Authmiddlewere.js";
export const userroute = Router();

userroute.post("/register", Register);
userroute.post("/login", Login);
userroute.post("/logout", Auth, Logout);
userroute.get("/getuser", Auth, getUserData);
