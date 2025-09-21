import User from "../models/user.model.js";
import Address from "../models/address.model.js";
import Wishlist from "../models/wishlist.model.js";
import ApiError from "../utils/ApiError.js";
import bcrypt from "bcrypt";

// ---------- AUTH LOGIC ----------
function generateRandomPassword(length = 12) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

export const createUser = async (name, email, password, role = "customer", address) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(400, "Email already exists");
  }

  // nếu không có password (guest checkout) → generate random
  const rawPassword = password || generateRandomPassword();
  const hashedPassword = await bcrypt.hash(rawPassword, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role,
  });

  if (address) {
    await Address.create({
      user_id: user._id,
      ...address,
      isDefault: true,
    });
  }

  // trả về rawPassword nếu là guest → gửi email cho user
  return { user, rawPassword: password ? null : rawPassword };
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

// ---------- ADDRESS LOGIC ----------
export const addAddress = async (userId, addressData) => {
  if (addressData.isDefault) {
    await Address.updateMany({ user_id: userId }, { isDefault: false });
  }
  return await Address.create({ user_id: userId, ...addressData });
};

export const getAddresses = async (userId) => {
  return await Address.find({ user_id: userId });
};

export const updateAddress = async (addressId, addressData) => {
  if (addressData.isDefault) {
    const address = await Address.findById(addressId);
    if (address) {
      await Address.updateMany({ user_id: address.user_id }, { isDefault: false });
    }
  }
  return await Address.findByIdAndUpdate(addressId, addressData, { new: true });
};

export const deleteAddress = async (addressId) => {
  return await Address.findByIdAndDelete(addressId);
};

export const setDefaultAddress = async (userId, addressId) => {
  await Address.updateMany({ user_id: userId }, { isDefault: false });
  return await Address.findByIdAndUpdate(addressId, { isDefault: true }, { new: true });
};