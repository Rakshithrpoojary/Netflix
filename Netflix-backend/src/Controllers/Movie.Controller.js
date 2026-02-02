import { uploadResult } from "../middlewere/fileupload.js";
import { moviemodel } from "../Models/movie.model.js";
import { usermodel } from "../Models/user.model.js";
export const AddMovie = async (req, res) => {
  try {
    const {
      moviename,
      description,
      gener,
      director,
      cast,
      category,
      videolink,
    } = req.body;
    console.log("B", req.body);
    if (
      Object.values(req.body).some(
        (field) => field === "" || field === null || field === undefined
      )
    ) {
      throw new Error("Please fill all the fields");
    }
    const bannerimage = await uploadResult(req.files["bannerimage"][0].path);
    const cardimage = await uploadResult(req.files["cardimage"][0].path);
    const movie = await moviemodel.create({
      moviename,
      description,
      gener,
      director,
      cast,
      category,
      videolink,
      bannerimage: bannerimage.url,
      cardimage: cardimage.url,
    });
    const find_user = await usermodel.findById(req.user._id);
    find_user.movie = [...find_user.movie, movie];
    find_user.save();
    return res.status(200).json({ data: find_user, message: "Movie created" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
