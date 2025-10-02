// controllers/product.controller.js
import productService from "../services/product.service.js";

const productController = {
  createProduct: async (req, res, next) => {
    try {
      const response = await productService.createProduct(req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  getProductById: async (req, res, next) => {
    try {
      const response = await productService.getProductById(req.params.id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  getProducts: async (req, res, next) => {
    try {
      // const { filter = {}, skip = 0, limit = 10, sort = {} } = req.query;
      // const response = await productService.getProducts(filter, {
      //   skip,
      //   limit,
      //   sort,
      // });
      // res.status(response.statusCode).json(response);
      res.json({ status: "okee  me" });
    } catch (err) {
      next(err);
    }
  },

  updateProduct: async (req, res, next) => {
    try {
      const response = await productService.updateProduct(
        req.params.id,
        req.body
      );
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  deleteProduct: async (req, res, next) => {
    try {
      const response = await productService.deleteProduct(req.params.id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },
};

export default productController;
