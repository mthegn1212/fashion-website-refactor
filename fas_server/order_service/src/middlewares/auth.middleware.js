// src/middlewares/auth.middleware.js
import jwt from "jsonwebtoken";
import ApiError from "../utils/apiError.js";

export const checkAccessToken = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      throw new ApiError(401, "Unauthorized", "MISSING_AUTH_HEADER");
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      throw new ApiError(401, "Unauthorized", "MISSING_ACCESS_TOKEN");
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // --- SỬA LỖI Ở ĐÂY ---
      // Ánh xạ (map) đúng các trường từ payload của bạn
      req.user = {
        id: decoded.userId, 
        name: decoded.name || decoded.email, // Dùng email làm tên nếu 'name' không có
        role: decoded.role,
      };
      // ---------------------

      // Kiểm tra lại để chắc chắn
      if (!req.user.id) {
        throw new Error("Token payload is missing user ID (userId).");
      }

      next();
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        throw new ApiError(401, "Access token expired", "TOKEN_EXPIRED");
      }
      throw new ApiError(401, "Invalid access token", "TOKEN_INVALID");
    }
  } catch (error) {
    next(error);
  }
};

export const checkRole = (roles = []) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new ApiError(403, "Forbidden", "You don't have permission"));
    }
    next();
  };
};