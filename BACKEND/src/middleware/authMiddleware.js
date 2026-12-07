
import jwt from "jsonwebtoken";
import { createHash } from "node:crypto";
import RevokedToken from "../models/RevokedToken.js";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Authentication token required.",
      });
    }

    const [scheme, token, ...extra] = authHeader.trim().split(/\s+/);

    if (
      scheme?.toLowerCase() !== "bearer" ||
      !token ||
      extra.length > 0
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid authorization format. Use Bearer token.",
      });
    }

    if (!process.env.ACCESS_TOKEN_SECRET) {
      return next(new Error("ACCESS_TOKEN_SECRET is not configured"));
    }

    let decoded;

    try {
      decoded = jwt.verify(
  token,
  process.env.ACCESS_TOKEN_SECRET,
  {
    algorithms: ["HS256"],
  }
);
    } catch (error) {
      return res.status(401).json({
        success: false,
        message:
          error.name === "TokenExpiredError"
            ? "Access token has expired. Please log in again."
            : "Invalid access token.",
      });
    }

    // Hash the token
    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    // Check whether this token has been revoked
    const revokedToken = await RevokedToken.findOne({ tokenHash });

    if (revokedToken) {
      return res.status(401).json({
        success: false,
        message: "This token has been revoked. Please log in again.",
      });
    }

    req.user = {
      id: decoded.sub,
    };

    req.token = token;
    req.tokenPayload = decoded;

    next();

  } catch (error) {
    next(error);
  }
};

export default authMiddleware;
