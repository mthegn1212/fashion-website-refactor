import User from "../models/user.model.js";
import Address from "../models/address.model.js";
import ApiError from "../utils/apiError.js";
import bcrypt from "bcrypt";

const userService = {
  createUser: async (name, email, password, role = "user") => {
    const existing = await User.findOne({ email });
    if (existing) {
      throw new ApiError(400, "Email đã tồn tại", "Bad Request");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    return user;
  },

  getUserWithAddress: async (id) => {
    const user = await User.findById(id);
    if (!user) return null;

    const address = await Address.findOne({ user_id: id, isDefault: true });
    return { user, address };
  },

  getUserById: async (id) => {
    return await User.findById(id);
  },

  getUserByEmail: async (email) => {
    return await User.findOne({ email });
  },
  updatePassword: async (id, newPassword) => {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    return await User.findByIdAndUpdate(id, { password: hashedPassword });
  },
  getAllUsers: async () => {
    return await User.find({ role: { $ne: "admin" } });
  },

  updateRole: async (id, role) => {
    return await User.findByIdAndUpdate(id, { role }, { new: true });
  },
};

export default userService;
