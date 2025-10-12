// controllers/auth.controller.js
import authService from "../services/auth.service.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/apiError.js";

const authController = {
  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;

      const result = await authService.login(email, password);

      return res.json(
        new ApiResponse({
          message: "login success",
          data: result,
        })
      );
    } catch (error) {
      next(error);
    }
  },

  login_admin: async (req, res, next) => {
    try {
      const { email, password } = req.body;

      const result = await authService.login_admin(email, password);

      return res.json(
        new ApiResponse({
          message: "login success",
          data: result,
        })
      );
    } catch (error) {
      next(error);
    }
  },

  logout: async (req, res, next) => {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken)
        throw new ApiError(
          400,
          "Missing refreshToken",
          "refreshToken is required"
        );

      const result = await authService.logout(refreshToken);
      return res.json(
        new ApiResponse({ message: "Logged out successfully", data: result })
      );
    } catch (error) {
      next(error);
    }
  },
  // Refresh token
  refreshToken: async (req, res, next) => {
    try {
      console.log("refesh:", req.body);
      const { refreshToken } = req.body;
      if (!refreshToken)
        throw new ApiError(400, "Refresh token is required", "Missing Token");

      const result = await authService.refreshAccessToken(refreshToken);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  },

  // Change password
  changePassword: async (req, res, next) => {
    try {
      const { userId, oldPassword, newPassword } = req.body;
      const result = await authService.changePassword(
        userId,
        oldPassword,
        newPassword
      );
      return res.json(
        new ApiResponse({ message: " change password success!" })
      );
    } catch (error) {
      // throw error;
      next(error);
    }
  },

  // Forgot password
  forgotPassword: async (req, res) => {
    try {
      const { email } = req.body;
      const result = await authService.forgotPassword(email);

      return res.json(new ApiResponse({ message: "ok" }));
    } catch (error) {
      next(error);
    }
  },

  // Guest checkout
  // guestCheckout: async (req, res) => {
  //   const { name, email, address } = req.body;
  //   const result = await authService.registerOrAttachGuest(
  //     name,
  //     email,
  //     address
  //   );
  //   res.status(result.status).json(result);
  // },

  resetPassword: async (req, res, next) => {
    try {
      const { email, token, newPassword } = req.body;
      const result = await authService.resetPassword(email, token, newPassword);

      res.json(new ApiResponse({ message: "Email verify has sent to user" }));
    } catch (error) {
      next(error);
    }
  },
};

export default authController;
