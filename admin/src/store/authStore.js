import { create } from "zustand";

export const useAuth = create((set) => ({
  accessToken: localStorage.getItem("accessToken") || "",
  refreshToken: localStorage.getItem("refreshToken") || "",
  user: JSON.parse(localStorage.getItem("user") || "null"),

  login: ({ accessToken, refeshToken, user }) => {
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refeshToken);
    localStorage.setItem("user", JSON.stringify(user));

    set({
      accessToken,
      refreshToken: refeshToken,
      user,
    });
  },

  logout: () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    set({
      accessToken: "",
      refreshToken: "",
      user: null,
    });
  },
}));
