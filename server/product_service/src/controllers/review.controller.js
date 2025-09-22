// controllers/review.controller.js
import * as reviewService from "../services/review.service.js";

const reviewController = {
  createReview: async (req, res, next) => {
    try {
      const response = await reviewService.createReview(req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  getReviewsByProduct: async (req, res, next) => {
    try {
      const response = await reviewService.getReviewsByProduct(req.params.productId);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  updateReview: async (req, res, next) => {
    try {
      const response = await reviewService.updateReview(req.params.id, req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  deleteReview: async (req, res, next) => {
    try {
      const response = await reviewService.deleteReview(req.params.id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  }
};

export default reviewController;