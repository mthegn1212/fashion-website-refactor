// controllers/user.controller.js
import * as userService from "../services/user.service.js";
import ApiResponse from "../utils/Api.response.js";
import ApiError from "../utils/ApiError.js";

// ================= USERS =================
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

// ================= WISHLIST =================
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

// ================= ADDRESSES =================
export const addAddress = async (req, res, next) => {
  try {
    const address = await userService.addAddress(req.user.id, req.body);
    res.json(new ApiResponse(201, "Address added", address));
  } catch (error) {
    next(error);
  }
};

export const getAddresses = async (req, res, next) => {
  try {
    const addresses = await userService.getAddresses(req.user.id);
    res.json(new ApiResponse(200, "Addresses fetched", addresses));
  } catch (error) {
    next(error);
  }
};

export const updateAddress = async (req, res, next) => {
  try {
    const address = await userService.updateAddress(req.params.addressId, req.body);
    res.json(new ApiResponse(200, "Address updated", address));
  } catch (error) {
    next(error);
  }
};

export const deleteAddress = async (req, res, next) => {
  try {
    await userService.deleteAddress(req.params.addressId);
    res.json(new ApiResponse(200, "Address deleted"));
  } catch (error) {
    next(error);
  }
};

export const setDefaultAddress = async (req, res, next) => {
  try {
    const address = await userService.setDefaultAddress(req.user.id, req.params.addressId);
    res.json(new ApiResponse(200, "Default address set", address));
  } catch (error) {
    next(error);
  }
};