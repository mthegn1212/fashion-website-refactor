// controllers/variant.controller.js
import variantService from "../services/variant.service.js";
import ApiResponse from "../utils/apiResponse.js";
import fs from "fs";

const variantController = {
  createVariant: async (req, res, next) => {
    try {
      console.log("Creating variant with body:", req.body);
      console.log("Uploaded files:", req.files);

      const response = await variantService.createVariant(req.body, req.files);
      console.log("Variant created:", response);

      return res.status(201).json(
        new ApiResponse({
          status: 201,
          data: response,
          message: "Variant created successfully",
        })
      );
    } catch (err) {
      console.error("Error in createVariant controller:", err);

      // Xóa files tạm nếu có lỗi
      if (req.files) {
        req.files.forEach((file) => {
          try {
            if (file.path && fs.existsSync(file.path)) {
              fs.unlinkSync(file.path);
              console.log(
                "✓ Deleted temp file in variant controller:",
                file.path
              );
            }
          } catch (fileError) {
            console.error("Error deleting temp file:", fileError.message);
          }
        });
      }

      next(err);
    }
  },

  getVariantById: async (req, res, next) => {
    try {
      const response = await variantService.getVariantById(req.params.id);
      return res.json(new ApiResponse({ data: response }));
    } catch (err) {
      next(err);
    }
  },

  getVariants: async (req, res, next) => {
    try {
      const { filter = {}, skip = 0, limit = 10, sort = {} } = req.query;
      const response = await variantService.getVariants(filter, {
        skip,
        limit,
        sort,
      });
      return res.json(new ApiResponse({ data: response }));
    } catch (err) {
      next(err);
    }
  },

  updateVariant: async (req, res, next) => {
    try {
      const response = await variantService.updateVariant(
        req.params.id,
        req.body
      );
      return res.json(new ApiResponse({ data: response }));
    } catch (err) {
      next(err);
    }
  },

  deleteVariant: async (req, res, next) => {
    try {
      const response = await variantService.deleteVariant(req.params.id);
      return res.json(new ApiResponse({ data: response }));
    } catch (err) {
      next(err);
    }
  },
};

export default variantController;
