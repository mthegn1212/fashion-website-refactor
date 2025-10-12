// controllers/user.controller.js
import userService from "../services/user.service.js";
import addressService from "../services/address.service.js";
import ApiResponse from "../utils/apiResponse.js";

const userController = {
  register: async (req, res, next) => {
    const { name, email, password, role, address } = req.body;
    try {
      const user = await userService.createUser(name, email, password, role);

      // 2. Nếu có address thì lưu
      let createdAddress = null;
      if (address) {
        createdAddress = await addressService.addAddress(user._id, address);
      }

      res.json(
        new ApiResponse({
          message: "User created successfully",
          data: { user, address: createdAddress },
        })
      );
    } catch (error) {
      next(error);
    }
  },

  getAll: async (req, res, next) => {
    try {
      const users = await userService.getAllUsers();
      return res.json(
        new ApiResponse({
          success: true,
          data: users,
          message: "Users fetched",
        })
      );
    } catch (error) {
      next(error);
    }
  },

  updateRole: async (req, res, next) => {
    try {
      const user = await userService.updateRole(req.params.id, req.body.role);
      res.json(new ApiResponse({ data: user, message: "Role updated" }));
    } catch (error) {
      next(error);
    }
  },

  getProfile: async (req, res, next) => {
    try {
      const user = await userService.getUserById(req.params.id);
      const addresses = await addressService.getAddressByUserId(req.params.id);
      res.json(
        new ApiResponse({
          data: { user, addresses },
          message: "Profile fetched successfully",
        })
      );
    } catch (error) {
      next(error);
    }
  },

  validateCredentials: async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await userService.validateUser(email, password);
      res.json(
        new ApiResponse({
          success: true,
          data: user,
          message: "Credentials valid",
        })
      );
    } catch (error) {
      next(error);
    }
  },

  getByEmail: async (req, res, next) => {
    try {
      const user = await userService.getUserByEmail(req.params.email);
      res.json(
        new ApiResponse({ success: true, data: user, message: "User found" })
      );
    } catch (error) {
      next(error);
    }
  },

  // blockUser: async (req, res, next) => {
  //   try {

  //   } catch (error) {
  //     next(error)
  //   }
  // },
};

export default userController;
