import AuthToken from "../models/authToken.model.js";
import axios from "axios";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { resetPasswordTemplate } from "../utils/emailTemplate.js";
import { sendEmail } from "../services/email.service.js";
import ApiResponse from "../utils/Api.response.js";
import ApiError from "../utils/ApiError.js";

const USER_SERVICE_URL = process.env.USER_SERVICE_URL || "http://fas_user_service:8002";

// Helper: lấy user từ response (support cả {data: {...}} và {...})
const extractUser = (response) => {
  if (!response || !response.data) return null;
  return response.data.data ?? response.data;
};

// Register a new auth token
export const registerAuthToken = async (name, email, password, role, shippingAddress) => {
  const response = await axios.post(`${USER_SERVICE_URL}/users`, {
    name,
    email,
    password,
    role,
    shippingAddress,
  });

  const user = extractUser(response);

  if (!user) {
    throw new ApiError(400, "Registration Failed", "Could not create user");
  }

  const accessToken = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  await AuthToken.create({
    user_id: user._id,
    token,
    type: "refresh",
    expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return new ApiResponse(201, "User registered successfully", {
    accessToken,
    token,
    user: { id: user._id, email: user.email, role: user.role },
  });
};

// Guest checkout
export const registerOrAttachGuest = async (name, email, address) => {
  try {
    const response = await axios.post(`${USER_SERVICE_URL}/users`, {
      name,
      email,
      role: "user",
      address,
    });

    const payload = extractUser(response);
    const { user, rawPassword } = payload;

    if (!user) {
      throw new ApiError(400, "Guest creation failed", "User object not returned");
    }

    // nếu có rawPassword (guest) → gửi mail
    if (rawPassword) {
      const mail = accountCreatedTemplate(user.email, rawPassword);
      await sendEmail(user.email, mail.subject, mail.html);
    }

    const accessToken = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "7d" }
    );

    await AuthToken.create({
      user_id: user._id,
      token,
      type: "refresh",
      expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return new ApiResponse(201, "Guest user created successfully", {
      accessToken,
      token,
      user: { id: user._id, email: user.email, role: user.role },
    });
  } catch (err) {
    if (err.response?.status === 409) {
      throw new ApiError(409, "Email already exists", "Please login to continue");
    }
    throw err;
  }
};

// Login user
export const login = async (email, password) => {
  const response = await axios.post(`${USER_SERVICE_URL}/users/validate`, {
    email,
    password,
  });

  const user = extractUser(response);

  if (!user) {
    throw new ApiError(401, "Login Failed", "Invalid email or password");
  }

  const accessToken = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  await AuthToken.create({
    user_id: user._id,
    token,
    type: "refresh",
    expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return new ApiResponse(200, "Login successful", {
    accessToken,
    token,
    user: { id: user._id, email: user.email, role: user.role },
  });
};

// Refresh access token
export const refreshAccessToken = async (oldtoken) => {
  const decoded = jwt.verify(oldtoken, process.env.JWT_REFRESH_SECRET);
  const userId = decoded.userId;

  const storedToken = await AuthToken.findOne({ user_id: userId, type: "refresh", token: oldtoken });
  if (!storedToken) {
    throw new ApiError(401, "Token Error", "Refresh token not found or expired");
  }

  const response = await axios.get(`${USER_SERVICE_URL}/users/${userId}`);
  const user = extractUser(response);

  if (!user) {
    throw new ApiError(404, "User Not Found", "User does not exist in User Service");
  }

  const newAccessToken = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  const newtoken = jwt.sign(
    { userId: userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  storedToken.token = newtoken;
  storedToken.expires_at = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  await storedToken.save();

  return new ApiResponse(200, "Token refreshed successfully", {
    accessToken: newAccessToken,
    token: newtoken,
  });
};

// Logout user
export const logout = async (token) => {
  await AuthToken.deleteOne({ token, type: "refresh" });
  return new ApiResponse(200, "Logout successful", null);
};

// Change password
export const changePassword = async (userId, oldPassword, newPassword) => {
  // validate old password
  await axios.post(`${USER_SERVICE_URL}/users/validate`, {
    userId,
    password: oldPassword,
  });

  await axios.put(`${USER_SERVICE_URL}/users/${userId}/password`, {
    newPassword,
  });

  return new ApiResponse(200, "Password changed successfully", null);
};

// Forgot password
export const forgotPassword = async (email) => {
  const response = await axios.get(`${USER_SERVICE_URL}/users/by-email/${email}`);
  const user = extractUser(response);

  if (!user) {
    throw new ApiError(404, "User Not Found", "No account found with that email");
  }

  const resetToken = crypto.randomBytes(32).toString("hex");

  await AuthToken.create({
    user_id: user._id,
    token: resetToken,
    type: "forgot_password",
    expires_at: new Date(Date.now() + 10 * 60 * 1000),
  });

  const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}&email=${user.email}`;
  const { subject, html } = resetPasswordTemplate(resetLink);

  await sendEmail(user.email, subject, html);

  return new ApiResponse(200, "Password reset email sent", null);
};

// Reset password
export const resetPassword = async (email, token, newPassword) => {
  const response = await axios.get(`${USER_SERVICE_URL}/users/by-email/${email}`);
  const user = extractUser(response);

  if (!user) {
    throw new ApiError(404, "User Not Found", "No account found with that email");
  }

  const storedToken = await AuthToken.findOne({
    user_id: user._id,
    token,
    type: "forgot_password",
  });

  if (!storedToken) {
    throw new ApiError(400, "Invalid Token", "Reset token is invalid or expired");
  }

  await axios.put(`${USER_SERVICE_URL}/users/${user._id}/password`, {
    newPassword,
  });

  await storedToken.deleteOne();

  return new ApiResponse(200, "Password reset successful", null);
};