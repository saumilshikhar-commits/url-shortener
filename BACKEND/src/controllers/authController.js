
import User from "../models/User.js";
import { hashPassword } from "../utils/passwordUtils.js";
import jwt from "jsonwebtoken";
import { createHash, randomBytes } from "node:crypto";
import RefreshToken from "../models/RefreshToken.js";
import RevokedToken from "../models/RevokedToken.js";
import { comparePassword } from "../utils/passwordUtils.js";


const REFRESH_TOKEN_EXPIRES_IN_DAYS = 7;

const generateRefreshToken = async (userId) => {
  // Generate a secure random token
  const refreshToken = randomBytes(64).toString("hex");

  // Hash the token before storing it
  const tokenHash = createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  // Set expiry to 7 days
  const expiresAt = new Date(
    Date.now() + REFRESH_TOKEN_EXPIRES_IN_DAYS * 24 * 60 * 60 * 1000
  );

  // Store only the hash in MongoDB
  await RefreshToken.create({
    user: userId,
    tokenHash,
    expiresAt,
  });

  // Return the original token to the user
  return refreshToken;
};


// ==========================================
// 1. REGISTER A NEW USER
// ==========================================

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};

    // Validate name
    if (typeof name !== "string" || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Name must contain at least 2 characters",
      });
    }

    if (name.trim().length > 50) {
      return res.status(400).json({
        success: false,
        message: "Name cannot exceed 50 characters",
      });
    }

    // Validate email
    if (typeof email !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      normalizedEmail.length > 254 ||
      !emailRegex.test(normalizedEmail)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    // Validate password
    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
    }

    if (Buffer.byteLength(password, "utf8") > 72) {
      return res.status(400).json({
        success: false,
        message: "Password is too long",
      });
    }

    // Check whether email already exists
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    // Hash password before saving
    const hashedPassword = await hashPassword(password);

    // Create new user
    const newUser = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    // Send response without password
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        createdAt: newUser.createdAt,
      },
    });
  } catch (error) {
    // Handle duplicate email race conditions
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    next(error);
  }
};



 // ==========================================
// 2. LOGIN AN EXISTING USER
// ==========================================

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    // Validate email
    if (typeof email !== "string" || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address",
      });
    }

    // Validate password
    if (typeof password !== "string" || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide your password",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Find user and explicitly include the password hash
    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+password");

    // Use the same message for unknown email and wrong password
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Compare entered password with stored hash
    const isPasswordCorrect = await comparePassword(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check JWT configuration
    if (!process.env.ACCESS_TOKEN_SECRET) {
      throw new Error("ACCESS_TOKEN_SECRET is not configured");
    }

    // Generate access token
    const accessToken = jwt.sign(
      {
        sub: user._id.toString(),
      },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m",
      }
    );
    const refreshToken = await generateRefreshToken(user._id);

    // Send successful login response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
        accessToken,
        refreshToken,
        tokenType: "Bearer",
        expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m",
      },
    });
  } catch (error) {
    next(error);
  }
};



export const getCurrentUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .select("name email createdAt");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};


export const logoutUser = async (req, res, next) => {
  try {
const { refreshToken } = req.body;

if (!refreshToken || typeof refreshToken !== "string") {
  return res.status(400).json({
    success: false,
    message: "Refresh token is required for logout.",
  });
}

const refreshTokenHash = createHash("sha256")
  .update(refreshToken)
  .digest("hex");

const revokedRefreshToken = await RefreshToken.findOneAndUpdate(
  {
    tokenHash: refreshTokenHash,
    user: req.user.id,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  },
  {
    $set: { revokedAt: new Date() },
  },
  { new: true }
);

if (!revokedRefreshToken) {
  return res.status(401).json({
    success: false,
    message: "Invalid or already revoked refresh token.",
  });
}

    const tokenHash = createHash("sha256")
      .update(req.token)
      .digest("hex");

    const expiresAt = new Date(req.tokenPayload.exp * 1000);

    await RevokedToken.create({
      tokenHash,
      expiresAt,
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully.",
    });
  } catch (error) {
    next(error);
  }
};


export const refreshAccessToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken || typeof refreshToken !== "string") {
      return res.status(400).json({
        success: false,
        message: "Refresh token is required.",
      });
    }

    if (!process.env.ACCESS_TOKEN_SECRET) {
      return next(new Error("ACCESS_TOKEN_SECRET is not configured"));
    }

    // Hash the refresh token received from the client
    const tokenHash = createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    // Find an active, unexpired refresh token
    const storedToken = await RefreshToken.findOne({
      tokenHash,
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    });

    if (!storedToken) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired refresh token. Please log in again.",
      });
    }

    // Revoke the old token so it cannot be reused
    const revokedToken = await RefreshToken.findOneAndUpdate(
      {
        _id: storedToken._id,
        revokedAt: null,
        expiresAt: { $gt: new Date() },
      },
      {
        $set: { revokedAt: new Date() },
      },
      { new: true }
    );

    if (!revokedToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token has already been used or revoked.",
      });
    }

    // Generate a new access token
    const accessToken = jwt.sign(
      { sub: storedToken.user.toString() },
      process.env.ACCESS_TOKEN_SECRET,
      {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m",
      }
    );

    // Generate and store a replacement refresh token
    const newRefreshToken = await generateRefreshToken(storedToken.user);

    return res.status(200).json({
      success: true,
      data: {
        accessToken,
        refreshToken: newRefreshToken,
      },
      tokenType: "Bearer",
      expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN || "15m",
    });
  } catch (error) {
    next(error);
  }
};
