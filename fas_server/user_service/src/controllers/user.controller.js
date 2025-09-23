// controllers/user.controller.js
import userService from "../services/user.service.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/apiError.js";

const userController = {
  register: async (req, res, next) => {
    const { name, email, password, role, shippingAddress } = req.body;
    try {
      const user = await userService.createUser(
        name,
        email,
        password,
        role,
        shippingAddress
      );
      res.json(
        new ApiResponse({
          message: "Create succesfully",
          data: user,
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
        new ApiResponse({ success: true, data: users, message: "user fetched" })
      );
    } catch (error) {
      next(error);
    }
  },

  updateRole: async (req, res, next) => {
    try {
      const user = await userService.updateRole(req.params.id, req.body.role);
      res.json(new ApiResponse({ data: user, message: "OK update" }));
    } catch (error) {
      next(error);
    }
  },

  getProfile: async (req, res, next) => {
    try {
      const user = await userService.getUserById(req.params.id);
      res.json(
        new ApiResponse({ success: true, data: user, message: "get success" })
      );
    } catch (error) {
      next(error);
    }
  },

  // For Auth Service to validate login credentials
  validateCredentials: async (req, res, next) => {
    try {
      const { email, password } = req.body;
      const user = await userService.validateUser(email, password);
      res.json(
        new ApiResponse({ success: true, data: user, message: "Credentials valid" })
      );
    } catch (error) {
      next(error);
    }
  },

  // For Auth Service to get user by email (password reset)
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
};

export default userController;
