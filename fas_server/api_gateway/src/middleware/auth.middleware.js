import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";


export const checkToken = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      throw new ApiError(401, "Unauthorized", "Missing Authorization header");
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      throw new ApiError(401, "Unauthorized", "Missing Bearer token");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { userId, role, ... }
    next();
  } catch (err) {
    next(
      new ApiError(
        401,
        "Unauthorized",
        err.message || "Invalid or expired token"
      )
    );
  }
};

export const checkRole = (role) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(
        new ApiError(401, "Unauthorized", "No user found in request")
      );
    }

    if (!role.includes(req.user.role)) {
      return next(new ApiError(403, "Forbidden", "You don't have permission"));
    }

    next();
  };
};
