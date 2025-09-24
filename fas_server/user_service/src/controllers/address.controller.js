// controllers/user.controller.js
import userService from "../services/user.service.js";
import ApiResponse from "../utils/apiResponse.js";
import addressService from "../services/address.service.js";
import ApiError from "../utils/apiError.js";

const addressController = {
  // ================= ADDRESSES =================
  addAddress: async (req, res, next) => {
    try {
      const address = await addressService.addAddress(req.user.id, req.body);
      res.json(
        new ApiResponse({
          message: "Ok",
          data: address,
        })
      );
    } catch (error) {
      next(error);
    }
  },

  getAddress: async (req, res, next) => {
    try {
      const addresses = await addressService.getAddresses(req.user.id);
      res.json(new ApiResponse({ data: addresses, message: "OK" }));
    } catch (error) {
      next(error);
    }
  },

  updateAddress: async (req, res, next) => {
    try {
      const address = await addressService.updateAddress(
        req.params.addressId,
        req.body
      );
      res.json(new ApiResponse({ data: address, message: "Updated" }));
    } catch (error) {
      next(error);
    }
  },

  deleteAddress: async (req, res, next) => {
    try {
      await addressService.deleteAddress(req.params.addressId);
      return res.json(new ApiResponse({ message: "deleted" }));
    } catch (error) {
      next(error);
    }
  },

  setDefaultAddress: async (req, res, next) => {
    try {
      const address = await addressService.setDefaultAddress(
        req.user.id,
        req.params.addressId
      );
      res.json(new ApiResponse({ message: "OK", data: address }));
    } catch (error) {
      next(error);
    }
  },
};

export default addressController;
