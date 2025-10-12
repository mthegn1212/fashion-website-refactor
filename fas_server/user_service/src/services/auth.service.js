import AuthToken from "../models/authToken.model.js";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { resetPasswordTemplate } from "../utils/emailTemplate.js";
// import { sendEmail } from "../services/email.service.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/apiError.js";

// Guest checkout
// export const registerOrAttachGuest = async (name, email, address) => {
//   try {
//     const response = await axios.post(`${USER_SERVICE_URL}/users`, {
//       name,
//       email,
//       role: "user",
//       address,
//     });

//     const payload = extractPayload(response);
//     const user = getUserFromPayload(payload);
//     const rawPassword = payload?.rawPassword ?? null;

//     if (!user || !user._id) {
//       throw new ApiError(
//         400,
//         "Guest creation failed",
//         "User object not returned"
//       );
//     }

//     // nếu có rawPassword (guest) → gửi mail
//     if (rawPassword) {
//       // accountCreatedTemplate may be defined elsewhere — keep existing usage
//       const mail = accountCreatedTemplate(user.email, rawPassword);
//       await sendEmail(user.email, mail.subject, mail.html);
//     }

//     const accessToken = jwt.sign(
//       { userId: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "60m" }
//     );

//     const token = jwt.sign(
//       { userId: user._id },
//       process.env.JWT_REFRESH_SECRET,
//       { expiresIn: "7d" }
//     );

//     await AuthToken.create({
//       user_id: user._id,
//       token,
//       type: "refresh",
//       expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
//     });

//     return new ApiResponse(201, "Guest user created successfully", {
//       accessToken,
//       token,
//       user: { id: user._id, email: user.email, role: user.role },
//     });
//   } catch (err) {
//     if (err.response?.status === 409) {
//       throw new ApiError(
//         409,
//         "Email already exists",
//         "Please login to continue"
//       );
//     }
//     // map some common 400->409 user-service behavior
//     if (
//       err.response?.status === 400 &&
//       err.response?.data?.title?.toLowerCase?.().includes("email")
//     ) {
//       throw new ApiError(
//         409,
//         "Email already exists",
//         "Please login to continue"
//       );
//     }
//     throw err;
//   }
// };

// Login user
const authService = {
  login: async (email, password) => {
    const user = await User.findOne({ email });
    if (!user) throw new ApiError(400, "User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new ApiError(400, "Password is not match");
    } else {
      const accessToken = jwt.sign(
        { userId: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "90m" }
      );
      const refreshToken = jwt.sign(
        { userId: user._id },
        process.env.JWT_REFRESH_SECRET,
        {
          expiresIn: "7d",
        }
      );

      await AuthToken.create({
        user_id: user._id,
        refreshToken,
        type: "refresh",
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });
      return {
        accessToken,
        refreshToken,
        user: { id: user._id, email: user.email, role: user.role },
      };
    }
  },

  login_admin: async (email, password) => {
    const user = await User.findOne({ email });
    if (!user) throw new ApiError(400, "User not found");
    if (user.role != "admin") {
      throw new ApiError(400, "Access denied!");
    } else {
      console.log("dã login with admin");
      return await authService.login(email, password);
    }
  },

  // Refresh access token
  refreshAccessToken: async (oldtoken) => {
    const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
    let decoded;
    try {
      decoded = jwt.verify(oldtoken, JWT_REFRESH_SECRET);
    } catch (error) {
      throw new ApiError(
        401,
        "Invalid or expired refresh token",
        "Token Error"
      );
    }

    const userId = decoded.userId;

    const storedToken = await AuthToken.findOne({
      user_id: userId,
      type: "refresh",
      token: oldtoken,
    });
    if (!storedToken) {
      throw new ApiError(
        401,
        "Refresh token not found or expired",
        "Token Error"
      );
    }

    const user = await User.findOne({ _id: userId });

    if (!user || !user._id) {
      throw new ApiError(
        404,
        "User Not Found",
        "User does not exist in User Service"
      );
    }

    const newAccessToken = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "60m" }
    );

    const newtoken = jwt.sign(
      { userId: userId },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: "7d" }
    );

    storedToken.token = newtoken;
    storedToken.expires_at = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await storedToken.save();

    return new ApiResponse({
      message: "Token refreshed successfully",
      data: {
        accessToken: newAccessToken,
        token: newtoken,
      },
    });
  },
  // Logout user
  logout: async (refreshToken) => {
    try {
      const deleted = await AuthToken.findOneAndDelete({
        refreshToken,
        type: "refresh",
      });

      if (!deleted) {
        throw new ApiError(404, "Refresh token not found", "Logout Error");
      }
      return { message: "Logged out successfully" };
    } catch (error) {
      throw error;
    }
  },
};

export default authService;

// Change password
export const changePassword = async (userId, oldPassword, newPassword) => {
  // Step 1: Lấy user theo ID
  const user = await User.findOne({ _id: userId });
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  // Step 2: Validate mật khẩu cũ
  const isValid = await bcrypt.compare(oldPassword, user.password);
  if (!isValid) {
    throw new ApiError(401, "Invalid old password");
  }

  // Step 3: Hash mật khẩu mới và lưu
  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  // Step 4: Trả response
  return user;
};
// Forgot password
export const forgotPassword = async (email) => {
  const user = await User.findOne({ email: email });
  if (!user) {
    throw new ApiError(
      404,
      "User Not Found",
      "No account found with that email"
    );
  }
  // sửa giúp
  const resetToken = crypto.randomBytes(32).toString("hex");

  await AuthToken.create({
    user_id: user._id,
    token: resetToken,
    type: "forgot_password",
    expires_at: new Date(Date.now() + 10 * 60 * 1000),
  });

  // const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}&email=${user.email}`;
  // gửi luôn khỏi gọi
  const { subject, html } = resetPasswordTemplate(resetLink);

  await sendEmail(user.email, subject, html);

  return { email: email, message: "had sent email" };
};

// Reset password
export const resetPassword = async (email, token, newPassword) => {
  const user = await User.findOne({ email: email });

  if (!user) {
    throw new ApiError(
      404,
      "User Not Found",
      "No account found with that email"
    );
  }

  const storedToken = await AuthToken.findOne({
    user_id: user._id,
    token,
    type: "forgot_password",
  });

  if (!storedToken) {
    throw new ApiError(
      400,
      "Invalid Token",
      "Reset token is invalid or expired"
    );
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  await storedToken.deleteOne();

  return new ApiResponse(200, "Password reset successful", null);
};

// export default {
//   login_admin,
//   login,
//   logout,
//   refreshAccessToken,
//   changePassword,
//   resetPassword,
//   forgotPassword,
// };
