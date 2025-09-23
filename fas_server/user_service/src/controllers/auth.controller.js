// controllers/auth.controller.js
import userService from "../services/user.service.js";
import ApiResponse from "../utils/Api.response.js";
import ApiError from "../utils/ApiError.js";

const authController = {
  register: async (req, res, next) => {
    try {
      const { name, email, password, role, address } = req.body;
      const user = await userService.createUser(
        name,
        email,
        password,
        role,
        address
      );
      res
        .status(201)
        .json(new ApiResponse(201, "User created successfully", user));
    } catch (error) {
      next(error);
    }
  },

  validate: async (req, res, next) => {
    try {
      const { email, password } = req.body;

      const user = await userService.validateUser(email, password);
      //
      if (!user)
        return res
          .status(401)
          .json(new ApiResponse(200, "Validated", "Invalid credentials"));

      return res.status(200).json(
        new ApiResponse(200, "Validated", {
          id: user._id,
          email: user.email,
          role: user.role,
        })
      );
    } catch (error) {
      next(error);
    }
  },

  getById: async (req, res, next) => {
    try {
      const user = await userService.getUserById(req.params.id);
      if (!user) throw new ApiError(404, "User not found");
      res.json(user);
    } catch (error) {
      next(error);
    }
  },

  getByEmail: async (req, res, next) => {
    try {
      const user = await userService.getUserByEmail(req.params.email);
      if (!user) throw new ApiError(404, "User not found");
      res.json(user);
    } catch (error) {
      next(error);
    }
  },

  changePassword: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { newPassword } = req.body;
      await userService.updatePassword(id, newPassword);
      res.json(new ApiResponse(200, "Password updated"));
    } catch (error) {
      next(error);
    }
  },
};

export default authController;
