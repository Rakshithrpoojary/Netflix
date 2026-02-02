import mongoose from "mongoose";

export const Dbconnect = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://poojaryrakshith986_db_user:51Kyt1UksywZ2Wra@netflix.mb4qolx.mongodb.net/Netflix"
    );
    console.log("Database connected");
  } catch (error) {
    console.log("connection failed", error);
  }
};
