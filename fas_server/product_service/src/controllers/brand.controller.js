// controllers/brand.controller.js
import brandService from "../services/brand.service.js";
import { validationResult } from "express-validator";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/apiResponse.js";

const brandController = {
  createBrand: async (req, res, next) => {
    try {
      const file = req.file || [];
      const brand = await brandService.createBrand(req.body, file);
      return res.json(new ApiResponse({ data: brand }));
    } catch (err) {
      next(err);
    }
  },

  getBrands: async (req, res, next) => {
    try {
      const response = await brandService.getBrands();
      res.json(new ApiResponse({ data: response }));
    } catch (err) {
      console.log(err);
      next(err);
    }
  },
  // Lấy danh sách brands với pagination và search
  // getBrands: async (req, res, next) => {
  //   try {
  //     const query = {
  //       page: req.query.page,
  //       limit: req.query.limit,
  //       search: req.query.search,
  //       sortBy: req.query.sortBy,
  //       sortOrder: req.query.sortOrder,
  //     };

  //     const response = await brandService.getBrands(query);
  //     res.status(response.statusCode).json(response);
  //   } catch (err) {
  //     next(err);
  //   }
  // },

  // Lấy brand theo ID
  getBrandById: async (req, res, next) => {
    try {
      const { id } = req.params;
      if (!id) {
        throw new ApiError(400, "Brand ID is required");
      }

      const response = await brandService.getBrandById(id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  // Cập nhật brand
  updateBrand: async (req, res, next) => {
    try {
      // Kiểm tra validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      const { id } = req.params;
      if (!id) {
        throw new ApiError(400, "Brand ID is required");
      }

      const files = req.files || [];
      const response = await brandService.updateBrand(id, req.body, files);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  // Xóa brand
  deleteBrand: async (req, res, next) => {
    try {
      const { id } = req.params;
      if (!id) {
        throw new ApiError(400, "Brand ID is required");
      }

      const response = await brandService.deleteBrand(id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  // Cập nhật hình ảnh brand
  updateBrandImage: async (req, res, next) => {
    try {
      const { id } = req.params;
      if (!id) {
        throw new ApiError(400, "Brand ID is required");
      }

      const files = req.files;
      if (!files || files.length === 0) {
        throw new ApiError(400, "Image file is required");
      }

      const response = await brandService.updateBrandImage(id, files);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  // Xóa hình ảnh brand
  removeBrandImage: async (req, res, next) => {
    try {
      const { id } = req.params;
      if (!id) {
        throw new ApiError(400, "Brand ID is required");
      }

      const response = await brandService.removeBrandImage(id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  // Bulk operations
  deleteBrands: async (req, res, next) => {
    try {
      const { ids } = req.body;
      if (!ids || !Array.isArray(ids) || ids.length === 0) {
        throw new ApiError(400, "Brand IDs array is required");
      }

      const results = [];
      const errors = [];

      for (const id of ids) {
        try {
          const response = await brandService.deleteBrand(id);
          results.push({ id, success: true, message: response.message });
        } catch (error) {
          errors.push({ id, success: false, message: error.message });
        }
      }

      res.status(200).json({
        success: true,
        message: `Processed ${ids.length} brands`,
        data: {
          successful: results,
          failed: errors,
          summary: {
            total: ids.length,
            successful: results.length,
            failed: errors.length,
          },
        },
      });
    } catch (err) {
      next(err);
    }
  },
};

export default brandController;
