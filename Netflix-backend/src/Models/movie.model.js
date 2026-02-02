import mongoose from "mongoose";

export const Movie = new mongoose.Schema(
  {
    moviename: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    gener: {
      type: String,
      required: true,
    },
    director: {
      type: String,
    },
    cast: {
      type: String,
    },
    category: {
      type: String,
    },
    bannerimage: {
      type: String,
    },
    cardimage: {
      type: String,
    },
    videolink: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export const moviemodel = mongoose.model("moviemodel", Movie);
