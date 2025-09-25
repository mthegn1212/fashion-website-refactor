import { create } from "zustand";

export const useAuth = create((set) => ({
  accessToken: localStorage.getItem("accessToken") || "",
  refreshToken: localStorage.getItem("refreshToken") || "",
  user: JSON.parse(localStorage.getItem("user") || "null"),

  login: ({ accessToken, token, user }) => {
    // token ở response chính là refreshToken
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", token);
    localStorage.setItem("user", JSON.stringify(user));

    set({
      accessToken,
      refreshToken: token,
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

  refreshTokenFn: async () => {
    const refreshToken = get().refreshToken;
    if (!refreshToken) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/auth/refresh`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken }),
        }
      );

      if (!res.ok) throw new Error("Failed to refresh token");

      const data = await res.json();
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);

      set({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      });
    } catch (err) {
      console.error("Refresh token error:", err);
      get().logout();
    }
  },
}));
