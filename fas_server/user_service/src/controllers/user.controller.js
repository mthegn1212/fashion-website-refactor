// controllers/user.controller.js
import userService from "../services/user.service.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/apiError.js";

const userController = {
  register: async (req, res, next) => {
    const { name, email, password, role, shippingAddress } = req.body;
    try {
      const user = await userService.createUser(
        name,
        email,
        password,
        role,
        shippingAddress
      );

      res.json(
        new ApiResponse({
          message: "Create succesfully",
          data: user,
        })
      );
    } catch (error) {
      next(error);
    }
  },

  getAll: async (req, res, next) => {
    try {
      const users = await userService.getAllUsers();
      res.json(new ApiResponse(200, "Users fetched", users));
    } catch (error) {
      next(error);
    }
  },

  updateRole: async (req, res, next) => {
    try {
      const user = await userService.updateRole(req.params.id, req.body.role);
      res.json(new ApiResponse(200, "Role updated", user));
    } catch (error) {
      next(error);
    }
  },

  // ================= CART =================
  addCart: async (req, res, next) => {
    try {
      const { product_id, quantity } = req.body;
      const cart = await userService.addToCart(
        req.user.id,
        product_id,
        quantity
      );
      res.json(new ApiResponse(201, "Added to cart", cart));
    } catch (error) {
      next(error);
    }
  },

  updateCart: async (req, res, next) => {
    try {
      const { product_id, quantity } = req.body;
      const cart = await userService.updateCart(
        req.user.id,
        product_id,
        quantity
      );
      res.json(new ApiResponse(200, "Cart updated", cart));
    } catch (error) {
      next(error);
    }
  },

  removeCart: async (req, res, next) => {
    try {
      const { product_id } = req.body;
      await userService.removeFromCart(req.user.id, product_id);
      res.json(new ApiResponse(200, "Removed from cart"));
    } catch (error) {
      next(error);
    }
  },

  getCart: async (req, res, next) => {
    try {
      const cart = await userService.getCart(req.user.id);
      res.json(new ApiResponse(200, "Cart fetched", cart));
    } catch (error) {
      next(error);
    }
  },

  getCartCount: async (req, res, next) => {
    try {
      const count = await userService.getCartCount(req.user.id);
      res.json(new ApiResponse(200, "Cart count fetched", { count }));
    } catch (error) {
      next(error);
    }
  },

  // ================= ADDRESSES =================
  addAddress: async (req, res, next) => {
    try {
      const address = await userService.addAddress(req.user.id, req.body);
      res.json(new ApiResponse(201, "Address added", address));
    } catch (error) {
      next(error);
    }
  },

  getAddress: async (req, res, next) => {
    try {
      const addresses = await userService.getAddresses(req.user.id);
      res.json(new ApiResponse(200, "Addresses fetched", addresses));
    } catch (error) {
      next(error);
    }
  },

  updateAddress: async (req, res, next) => {
    try {
      const address = await userService.updateAddress(
        req.params.addressId,
        req.body
      );
      res.json(new ApiResponse(200, "Address updated", address));
    } catch (error) {
      next(error);
    }
  },

  deleteAddress: async (req, res, next) => {
    try {
      await userService.deleteAddress(req.params.addressId);
      res.json(new ApiResponse(200, "Address deleted"));
    } catch (error) {
      next(error);
    }
  },

  setDefaultAddress: async (req, res, next) => {
    try {
      const address = await userService.setDefaultAddress(
        req.user.id,
        req.params.addressId
      );
      res.json(new ApiResponse(200, "Default address set", address));
    } catch (error) {
      next(error);
    }
  },
};

export default userController;
