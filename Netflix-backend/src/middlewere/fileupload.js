import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
cloudinary.config({
  cloud_name: "dnbnsimy4",
  api_key: "726583632318331",
  api_secret: "WYBzKMElUmNiZJmvUR6cJClS-lQ",
});

export const uploadResult = async (filepath) => {
  try {
    const fileurl = await cloudinary.uploader.upload(filepath, {
      resource_type: "auto",
    });
    return fileurl;
  } catch (error) {
    fs.unlinkSync(filepath);
    return null;
  }
};
