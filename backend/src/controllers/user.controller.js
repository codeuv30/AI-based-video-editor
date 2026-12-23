import {
  registerValidator,
  loginUserValidator,
} from "../validators/user.validator.js";
import CONFIG from "../config/config.js";
import userModel from "../schema/users.schema.js";
import jwt from "jsonwebtoken";
import argon2 from "argon2";

export const registerUser = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        success: false,
        message: "Request body is missing",
        errors: { common: "Request body is missing" },
      });
    }
    const result = registerValidator.safeParse(req.body);

    if (!result.success) {
      const errors = {};
      result.error.issues.forEach(
        (issue) => (errors[issue.path[0]] = issue.message),
      );
      return res
        .status(400)
        .json({ success: false, message: "Validation failed", errors });
    }

    const userConfig = result.data;

    const isUserAlreadyExist = await userModel.findOne({
      $or: [{ username: userConfig.username }, { email: userConfig.email }],
    });

    if (isUserAlreadyExist) {
      return res.status(400).json({
        success: false,
        message: "Validation Failed",
        errors: { common: "Username or Email already taken." },
      });
    }

    const user = await userModel.create(userConfig);

    const token = jwt.sign(
      { id: user._id, username: user.username, email: user.email },
      CONFIG.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (error) {
    console.error("Error occurred while registering user:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        success: false,
        message: "Request body is missing",
        errors: { common: "Request body is missing" },
      });
    }

    const result = loginUserValidator.safeParse(req.body);

    if (!result.success) {
      const errors = {};
      result.error.issues.forEach(
        (issue) => (errors[issue.path[0]] = issue.message),
      );
      return res
        .status(400)
        .json({ success: false, message: "Validation failed", errors });
    }

    const isUser = await userModel.findOne({
      $or: [
        { email: result.data.emailOrUsername },
        { username: result.data.emailOrUsername },
      ],
    });

    if (!isUser) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
        errors: { common: "Invalid credentials" },
      });
    }

    let isCorrectPassword = await argon2.verify(
      isUser.password,
      result.data.password,
    );

    if (!isCorrectPassword) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
        errors: { common: "Invalid credentials" },
      });
    }

    const token = jwt.sign(
      {
        id: isUser._id,
        username: isUser.username,
        email: isUser.email,
      },
      CONFIG.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      user: { id: isUser._id, username: isUser.username, email: isUser.email },
    });
  } catch (error) {
    console.error("Error occurred while logging in user:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: "User fetched successfully",
    user: req.user,
  });
};

export const logout = async (req, res) => {
  res.clearCookie("token");

  return res.status(200).json({
    success: true,
    message: "User logged out successfully.",
  });
};