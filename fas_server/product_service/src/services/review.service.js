import Review from '../models/review.model.js';
import ApiResponse from '../utils/Api.response.js';
import ApiError from '../utils/ApiError.js';

const createReview = async (data) => {
  const review = await Review.create(data);
  return new ApiResponse(201, review, 'Review created');
};

const getReviewsByProduct = async (productId) => {
  const reviews = await Review.find({ product: productId });
  return new ApiResponse(200, reviews);
};

const updateReview = async (id, data) => {
  const review = await Review.findByIdAndUpdate(id, data, { new: true });
  if (!review) throw new ApiError(404, 'Review not found');
  return new ApiResponse(200, review, 'Review updated');
};

const deleteReview = async (id) => {
  const review = await Review.findByIdAndDelete(id);
  if (!review) throw new ApiError(404, 'Review not found');
  return new ApiResponse(200, review, 'Review deleted');
};

export default {
  createReview,
  getReviewsByProduct,
  updateReview,
  deleteReview,
}