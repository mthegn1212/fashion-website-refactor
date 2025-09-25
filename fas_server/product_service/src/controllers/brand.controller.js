// controllers/brand.controller.js
import brandService from "../services/brand.service.js";

const brandController = {
  createBrand: async (req, res, next) => {
    try {
      const response = await brandService.createBrand(req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  getBrands: async (req, res, next) => {
    try {
      const response = await brandService.getBrands();
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  updateBrand: async (req, res, next) => {
    try {
      const response = await brandService.updateBrand(req.params.id, req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  deleteBrand: async (req, res, next) => {
    try {
      const response = await brandService.deleteBrand(req.params.id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  updateAvtBrand: async (req, res, next) => {
    try {
      const response = await brandService.updateAvtBrand(req.params.id, req.body.avatar);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  }
};

export default brandController;