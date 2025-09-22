// controllers/variant.controller.js
import * as variantService from "../services/variant.service.js";

const variantController = {
  createVariant: async (req, res, next) => {
    try {
      const response = await variantService.createVariant(req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  getVariantById: async (req, res, next) => {
    try {
      const response = await variantService.getVariantById(req.params.id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  getVariants: async (req, res, next) => {
    try {
      const { filter = {}, skip = 0, limit = 10, sort = {} } = req.query;
      const response = await variantService.getVariants(filter, { skip, limit, sort });
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  updateVariant: async (req, res, next) => {
    try {
      const response = await variantService.updateVariant(req.params.id, req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  deleteVariant: async (req, res, next) => {
    try {
      const response = await variantService.deleteVariant(req.params.id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  }
};

export default variantController;