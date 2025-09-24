// controllers/user.controller.js
import cartService from "../services/cart.service.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/apiError.js";

const cartController = {
  // ================= CART =================
  addCart: async (req, res, next) => {
    try {
      const { product_id, quantity } = req.body;
      const cart = await cartService.addToCart(
        req.user.id,
        product_id,
        quantity
      );
      res.json(new ApiResponse({ message: "Added to cart", data: cart }));
    } catch (error) {
      next(error);
    }
  },

  updateCart: async (req, res, next) => {
    try {
      const { product_id, quantity } = req.body;
      const cart = await cartService.updateCart(
        req.user.id,
        product_id,
        quantity
      );
      res.json(new ApiResponse({ data: cart, message: "updated" }));
    } catch (error) {
      next(error);
    }
  },

  removeCart: async (req, res, next) => {
    try {
      const { product_id } = req.body;
      await cartService.removeFromCart(req.user.id, product_id);
      res.json(new ApiResponse({ message: "Deleted", data: product_id }));
    } catch (error) {
      next(error);
    }
  },

  getCart: async (req, res, next) => {
    try {
      const cart = await cartService.getCart(req.user.id);
      res.json(new ApiResponse({ data: cart, message: "OK" }));
    } catch (error) {
      next(error);
    }
  },

  getCartCount: async (req, res, next) => {
    try {
      const count = await cartService.getCartCount(req.user.id);
      res.json(new ApiResponse({ message: "OK", data: count }));
    } catch (error) {
      next(error);
    }
  },
};

export default cartController;
