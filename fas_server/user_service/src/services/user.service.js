import User from "../models/user.model.js";
import Address from "../models/address.model.js";
import ApiError from "../utils/apiError.js";
import bcrypt from "bcrypt";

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

  return user;
};

const getUserWithAddress = async (id) => {
  const user = await User.findById(id);
  if (!user) return null;

  const address = await Address.findOne({ user_id: id, isDefault: true });
  return { user, address };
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

const getAllUsers = async () => {
  return await User.find();
};

const updateRole = async (id, role) => {
  return await User.findByIdAndUpdate(id, { role }, { new: true });
};

export default {
  createUser,
  getUserById,
  getUserByEmail,
  updatePassword,
  getAllUsers,
  updateRole,
  getUserWithAddress,
};
