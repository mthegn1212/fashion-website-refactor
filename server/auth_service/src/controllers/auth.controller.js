import * as authService from "../services/auth.service.js";
import ApiError from "../utils/ApiError.js";

// Register
export const register = async (req, res) => {
  const { name, email, password, role, shippingAddress } = req.body;
  const result = await authService.registerAuthToken(name, email, password, role, shippingAddress);
  res.status(result.status).json(result);
};

// Login
export const login = async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  res.status(result.status).json(result);
};

// Refresh token
export const refreshToken = async (req, res) => {
  const { token } = req.body;
  if (!token) throw new ApiError(400, "Missing Token", "Refresh token is required");

  const result = await authService.refreshAccessToken(token);
  res.status(result.status).json(result);
};

// Logout
export const logout = async (req, res) => {
  const { token } = req.body;
  if (!token) throw new ApiError(400, "Missing Token", "Refresh token is required");

  const result = await authService.logout(token);
  res.status(result.status).json(result);
};

// Change password
export const changePassword = async (req, res) => {
  const { userId, oldPassword, newPassword } = req.body;
  const result = await authService.changePassword(userId, oldPassword, newPassword);
  res.status(result.status).json(result);
};

// Forgot password
export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  const result = await authService.forgotPassword(email);
  res.status(result.status).json(result);
};

// Reset password
export const resetPassword = async (req, res) => {
  const { email, token, newPassword } = req.body;
  const result = await authService.resetPassword(email, token, newPassword);
  res.status(result.status).json(result);
};

// Guest checkout
export const guestCheckout = async (req, res) => {
  const { name, email, address } = req.body;
  const result = await authService.registerOrAttachGuest(name, email, address);
  res.status(result.status).json(result);
};