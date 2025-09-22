// controllers/category.controller.js
import * as categoryService from "../services/category.service.js";

const categoryController = {
  createCategory: async (req, res, next) => {
    try {
      const response = await categoryService.createCategory(req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  getCategories: async (req, res, next) => {
    try {
      const response = await categoryService.getCategories();
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  updateCategory: async (req, res, next) => {
    try {
      const response = await categoryService.updateCategory(req.params.id, req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  deleteCategory: async (req, res, next) => {
    try {
      const response = await categoryService.deleteCategory(req.params.id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  }
};

export default categoryController;