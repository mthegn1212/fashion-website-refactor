import { create } from "zustand";

export const useAuth = create((set) => ({
  token: localStorage.getItem("token") || "",
  profile: JSON.parse(localStorage.getItem("profile") || "null"),
  token_type: localStorage.getItem("token_type") || "",

  login: ({ token, profile, token_type }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("token_type", token_type);
    localStorage.setItem("profile", JSON.stringify(profile));
    set({ token, profile, token_type });
  },
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("token_type");
    localStorage.removeItem("profile");
    set({ token: "", token_type: "", profile: null });
  },
}));
