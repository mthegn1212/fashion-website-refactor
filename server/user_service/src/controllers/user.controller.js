import * as userService from "../services/user.service.js";
import ApiResponse from "../utils/Api.response.js";
import ApiError from "../utils/ApiError.js";

export const getAll = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.json(new ApiResponse(200, "Users fetched", users));
  } catch (error) {
    next(error);
  }
};

export const updateRole = async (req, res, next) => {
  try {
    const user = await userService.updateRole(req.params.id, req.body.role);
    res.json(new ApiResponse(200, "Role updated", user));
  } catch (error) {
    next(error);
  }
};

// Wishlist
export const addWishlist = async (req, res, next) => {
  try {
    const wishlist = await userService.addToWishlist(req.user.id, req.body.productId);
    res.json(new ApiResponse(201, "Added to wishlist", wishlist));
  } catch (error) {
    next(error);
  }
};

export const removeWishlist = async (req, res, next) => {
  try {
    await userService.removeFromWishlist(req.user.id, req.body.productId);
    res.json(new ApiResponse(200, "Removed from wishlist"));
  } catch (error) {
    next(error);
  }
};

export const getWishlist = async (req, res, next) => {
  try {
    const wishlist = await userService.getWishlist(req.user.id);
    res.json(new ApiResponse(200, "Wishlist fetched", wishlist));
  } catch (error) {
    next(error);
  }
};