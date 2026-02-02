import jwt from "jsonwebtoken";
import { GenerateTokens } from "../Controllers/User.Controller.js";
import { usermodel } from "../Models/user.model.js";

export const Auth = async (req, res, next) => {
  try {
    const AccessToken =
      req?.cookies.AccessToken ||
      req.header("Authorization")?.replace("Bearer ", "");
    const RefreshTokenfromuser = req?.cookies.RefreshToken;
    console.log(AccessToken);
    if (!AccessToken) {
      throw new Error("Unauthorised Request");
    }
    const decodeToken = jwt.decode(AccessToken);
    if (!decodeToken?._id) {
      throw new Error("Unauthorised Request");
    }
    const finduser = await usermodel.findById(decodeToken._id);
    let verifyaccessToken;
    try {
      verifyaccessToken = jwt.verify(
        AccessToken,
        "gcouicyititcygshaghgaytcytyct"
      );
    } catch (error) {
      if (error.message == "jwt expired") {
        try {
          jwt.verify(RefreshTokenfromuser, "gcouicyititcygshaghgaytcytyct");
        } catch (error) {
          throw new Error("Please login");
        }
        const { AccessToken, RefreshToken } = await GenerateTokens(
          decodeToken?._id
        );
        finduser.RefreshToken = RefreshToken;
        await finduser.save();
        res.cookie("AccessToken", AccessToken);
        res.cookie("refreshToken", RefreshToken);
      } else {
        throw new Error("Invalid user,please login");
      }
    }
    req.user = finduser;
    next();
  } catch (error) {
    throw new Error("Invalid user");
  }
};
