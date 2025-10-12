import api from "./api";
import { toast } from "react-toastify";

export const authService = () => {
  const resource = "/api/auth";
  const loginAdmin = async ({ email, password }) => {
    try {
      const res = await api.post(resource + "/login-admin", {
        email,
        password,
      });
      return res.data;
    } catch (err) {
      throw err.response.data;
    }
  };

  const loginUser = async ({ email, password }) => {
    try {
      const res = await api.post(resource + "api/auth/login-admin", {
        email,
        password,
      });
      return res.data;
    } catch (err) {
      throw err.response || err;
    }
  };

  const sendOTP = async (data) => {
    try {
      const res = await api.post(resource + "send-otp", { email: data });
      return res.data;
    } catch (err) {
      console.error(err.message);
      throw new Error(err.response?.data?.message || err.message);
    }
  };

  const verifyOTP = async ({ tokenOTP, confirmOTP }) => {
    try {
      const res = await api.post(resource + "verify-otp", {
        otpToken: tokenOTP,
        OTP: confirmOTP,
      });
      return res.data;
    } catch (err) {
      toast.error(err.message);
      throw new Error(err.message);
    }
  };

  return {
    loginAdmin,
    loginUser,

    sendOTP,
    verifyOTP,
  };
};
