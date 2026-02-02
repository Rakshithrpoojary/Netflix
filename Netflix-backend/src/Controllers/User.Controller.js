import { moviemodel } from "../Models/movie.model.js";
import { usermodel } from "../Models/user.model.js";

export const GenerateTokens = async function (id) {
  const user = await usermodel.findById(id);
  const AccessToken = user.AccessTokenmethod();
  const RefreshToken = user.RefreshTokenmethod();
  user.RefreshToken = RefreshToken;
  await user.save({ validateBeforeSave: false });
  return { AccessToken, RefreshToken };
};

export const Register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (
      Object.values(req.body).some(
        (field) => field === "" || field === null || field === undefined
      )
    ) {
      throw new Error("Please fill all the fields");
    }
    const findUser = await usermodel.findOne({ name, email });
    if (findUser) {
      throw new Error("User already exsit");
    }
    const userdata = await usermodel.create({ name, email, password });
    const user_details = await usermodel
      .findById(userdata._id)
      .select("-password");

    return res
      .status(200)
      .json({ data: user_details, message: "User registered succesfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (
      Object.values(req.body).some(
        (field) => field === "" || field === null || field === undefined
      )
    ) {
      throw new Error("Please fill all the fields");
    }
    const findUser = await usermodel.findOne({ email });
    if (!findUser) {
      throw new Error("Invalid email or passwords");
    }
    const passwordcheck = findUser.ispasswordCheck(password);
    if (!passwordcheck) {
      throw new Error("Invalid email or password");
    }

    const { AccessToken, RefreshToken } = await GenerateTokens(findUser._id);
    const movies = await moviemodel.find();
    const user_details = await usermodel
      .findById(findUser._id)
      .select("-password");
    user_details.movie = movies;
    user_details.save();

    const options = {
      // expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day from now
      // httpOnly: true, // Helps prevent XSS attacks
      // secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      // sameSite: "strict", // Helps prevent CSRF attacks
    };

    return res
      .cookie("AccessToken", AccessToken, options)
      .cookie("RefreshToken", RefreshToken, options)
      .status(200)
      .json({ data: user_details, message: "User loged in succesfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const Logout = async (req, res) => {
  try {
    await usermodel.findByIdAndUpdate(
      req.user._id,
      {
        $unset: {
          $RefreshToken: "",
        },
      },
      {
        new: true,
      }
    );

    return res
      .clearCookie("AccessToken")
      .clearCookie("RefreshToken")
      .status(200)
      .json({ message: "User loged out in succesfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getUserData = async (req, res) => {
  try {
    const findUser = await usermodel.findById(req.user._id).select("-password");
    if (!findUser) {
      throw new Error("Invalid request");
    }
    console.log(findUser);
    return res.status(200).json({ data: findUser });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
