import Review from '../models/review.model.js';
import ApiResponse from "../utils/apiResponse.js";
import ApiError from '../utils/ApiError.js';

const createReview = async (data) => {
  const review = await Review.create(data);
  return new ApiResponse({
    status: 201,
    data: review,
    message: 'Review created successfully',
  });
};

const getReviewsByProduct = async (productId) => {
  const reviews = await Review.find({ product: productId });

  return new ApiResponse({
    status: 200,
    data: reviews,
    message: 'Reviews retrieved successfully',
  });
};

const updateReview = async (id, data) => {
  const review = await Review.findByIdAndUpdate(id, data, { new: true });
  if (!review) throw new ApiError(404, 'Review not found');

  return new ApiResponse({
    status: 200,
    data: review,
    message: 'Review updated successfully',
  });
};

const deleteReview = async (id) => {
  const review = await Review.findByIdAndDelete(id);
  if (!review) throw new ApiError(404, 'Review not found');

  return new ApiResponse({
    status: 200,
    data: review,
    message: 'Review deleted successfully',
  });
};

export default {
  createReview,
  getReviewsByProduct,
  updateReview,
  deleteReview,
};