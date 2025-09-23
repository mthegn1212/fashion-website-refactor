// controllers/user.controller.js
import userService from "../services/user.service.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/apiError.js";

const addressController = {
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

export default addressController;
