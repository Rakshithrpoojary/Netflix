import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Movie } from "./movie.model.js";
const User = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: "user",
    },
    RefreshToken: {
      type: String,
    },
    movie: {
      type: [Movie],
    },
  },
  {
    timestamps: true,
  }
);
User.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});
User.methods.ispasswordCheck = async function (password) {
  await bcrypt.compare(password, this.password);
};
User.methods.AccessTokenmethod = function () {
  return jwt.sign(
    { _id: this._id, name: this.name, email: this.email },
    "gcouicyititcygshaghgaytcytyct",
    { expiresIn: "1d" }
  );
};
User.methods.RefreshTokenmethod = function () {
  return jwt.sign(
    { _id: this._id, name: this.name, email: this.email },
    "gcouicyititcygshaghgaytcytyct",
    { expiresIn: "10d" }
  );
};
export const usermodel = mongoose.model("usermodel", User);
