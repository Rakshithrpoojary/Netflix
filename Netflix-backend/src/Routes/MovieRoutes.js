import { Router } from "express";
import { Auth } from "../middlewere/Authmiddlewere.js";
import { AddMovie } from "../Controllers/Movie.Controller.js";
import { upload } from "../middlewere/Multermiddlewere.js";
export const movieroute = Router();

movieroute.post(
  "/addmovie",
  Auth,
  upload.fields([{ name: "bannerimage" }, { name: "cardimage" }]),
  AddMovie
);
