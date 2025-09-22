import Review from '../models/review.model.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';

export const createReview = async (data) => {
  const review = await Review.create(data);
  return new ApiResponse(201, review, 'Review created');
};

export const getReviewsByProduct = async (productId) => {
  const reviews = await Review.find({ product: productId });
  return new ApiResponse(200, reviews);
};

export const updateReview = async (id, data) => {
  const review = await Review.findByIdAndUpdate(id, data, { new: true });
  if (!review) throw new ApiError(404, 'Review not found');
  return new ApiResponse(200, review, 'Review updated');
};

export const deleteReview = async (id) => {
  const review = await Review.findByIdAndDelete(id);
  if (!review) throw new ApiError(404, 'Review not found');
  return new ApiResponse(200, review, 'Review deleted');
};