import User from "../models/user.model.js";
import Address from "../models/address.model.js";
import Cart from "../models/cart.model.js";
import ApiError from "../utils/apiError.js";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

// ---------- AUTH LOGIC ----------
function generateRandomPassword(length = 12) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

const createUser = async (name, email, password, role = "user", address) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(400, "Email đã tồn tại", "Bad Request");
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
  return user;
};

const validateUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  return isMatch ? user : null;
};

const getUserById = async (id) => {
  return await User.findById(id);
};

const getUserByEmail = async (email) => {
  return await User.findOne({ email });
};

const updatePassword = async (id, newPassword) => {
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  return await User.findByIdAndUpdate(id, { password: hashedPassword });
};

// ---------- USER LOGIC ----------
const getAllUsers = async () => {
  return await User.find();
};

const updateRole = async (id, role) => {
  return await User.findByIdAndUpdate(id, { role }, { new: true });
};

// ---------- CART ----------
const addToCart = async (userId, productId, quantity = 1) => {
  const existing = await Cart.findOne({
    user_id: userId,
    product_id: productId,
  });
  if (existing) {
    existing.quantity += quantity;
    return await existing.save();
  }
  return await Cart.create({
    user_id: userId,
    product_id: productId,
    quantity,
  });
};

const updateCart = async (userId, productId, quantity) => {
  return await Cart.findOneAndUpdate(
    { user_id: userId, product_id: productId },
    { $set: { quantity } },
    { new: true }
  );
};

const removeFromCart = async (userId, productId) => {
  return await Cart.findOneAndDelete({
    user_id: userId,
    product_id: productId,
  });
};

const getCart = async (userId) => {
  return await Cart.find({ user_id: userId }).populate("product_id");
};

const getCartCount = async (userId) => {
  const result = await Cart.aggregate([
    { $match: { user_id: new mongoose.Types.ObjectId(userId) } },
    { $group: { _id: null, total: { $sum: "$quantity" } } },
  ]);
  return result[0]?.total || 0;
};

// ---------- ADDRESS LOGIC ----------
const addAddress = async (userId, addressData) => {
  if (addressData.isDefault) {
    await Address.updateMany({ user_id: userId }, { isDefault: false });
  }
  return await Address.create({ user_id: userId, ...addressData });
};

const getAddresses = async (userId) => {
  return await Address.find({ user_id: userId });
};

const updateAddress = async (addressId, addressData) => {
  if (addressData.isDefault) {
    const address = await Address.findById(addressId);
    if (address) {
      await Address.updateMany(
        { user_id: address.user_id },
        { isDefault: false }
      );
    }
  }
  return await Address.findByIdAndUpdate(addressId, addressData, { new: true });
};

const deleteAddress = async (addressId) => {
  return await Address.findByIdAndDelete(addressId);
};

const setDefaultAddress = async (userId, addressId) => {
  await Address.updateMany({ user_id: userId }, { isDefault: false });
  return await Address.findByIdAndUpdate(
    addressId,
    { isDefault: true },
    { new: true }
  );
};

export default {
  createUser,
  validateUser,
  getUserById,
  getUserByEmail,
  updatePassword,
  getAllUsers,
  updateRole,
  addToCart,
  updateCart,
  removeFromCart,
  getCart,
  getCartCount,
  addAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
};
