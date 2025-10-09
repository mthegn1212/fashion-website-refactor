// controllers/product.controller.js
import productService from "../services/product.service.js";
import fs from 'fs';
import ApiResponse from "../utils/apiResponse.js";

const productController = {
  createProduct: async (req, res, next) => {
    try {
      console.log('Creating product with body:', req.body);
      console.log('Uploaded files:', req.files);
      
      const response = await productService.createProduct(req.body, req.files);
      console.log('Product created:', response);
      
      return res.status(201).json(
        new ApiResponse({
          status: 201,
          data: response,
          message: "Product created successfully",
        })
      );
    } catch (err) {
      console.error('Error in createProduct controller:', err);
      
      if (req.files) {
        req.files.forEach(file => {
          try {
            if (file.path && fs.existsSync(file.path)) {
              fs.unlinkSync(file.path);
              console.log('✓ Deleted temp file in controller:', file.path);
            } else {
              console.log('ℹ️ File already deleted or not exists:', file.path);
            }
          } catch (fileError) {
            console.error('Error deleting temp file:', fileError.message);
          }
        });
      }
      
      next(err);
    }
  },

  getProductById: async (req, res, next) => {
    try {
      const response = await productService.getProductById(req.params.id);
      return res.json(new ApiResponse({ data: response }));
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
      // return res.json(new ApiResponse({ data: response }));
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
      return res.json(new ApiResponse({ data: response }));
    } catch (err) {
      next(err);
    }
  },

  deleteProduct: async (req, res, next) => {
    try {
      const response = await productService.deleteProduct(req.params.id);
      return res.json(new ApiResponse({ data: response }));
    } catch (err) {
      next(err);
    }
  },
};

export default productController;
