import User from "../models/user.model.js";
import Wishlist from "../models/wishlist.model.js";
import ApiError from "../utils/ApiError.js";
import bcrypt from "bcrypt";

// ---------- AUTH LOGIC ----------
export const createUser = async (name, email, password, role, shippingAddress) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(400, "Email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role,
    shippingAddress,
  });
  return user;
};

export const validateUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  return isMatch ? user : null;
};

export const getUserById = async (id) => {
  return await User.findById(id);
};

export const getUserByEmail = async (email) => {
  return await User.findOne({ email });
};

export const updatePassword = async (id, newPassword) => {
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  return await User.findByIdAndUpdate(id, { password: hashedPassword });
};

// ---------- USER LOGIC ----------
export const getAllUsers = async () => {
  return await User.find();
};

export const updateRole = async (id, role) => {
  return await User.findByIdAndUpdate(id, { role }, { new: true });
};

// ---------- WISHLIST ----------
export const addToWishlist = async (userId, productId) => {
  return await Wishlist.create({ user_id: userId, product_id: productId });
};

export const removeFromWishlist = async (userId, productId) => {
  return await Wishlist.findOneAndDelete({ user_id: userId, product_id: productId });
};

export const getWishlist = async (userId) => {
  return await Wishlist.find({ user_id: userId }).populate("product_id");
};