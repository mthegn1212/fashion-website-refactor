import Variant from '../models/variant.model.js';
import ApiResponse from "../utils/apiResponse.js";
import ApiError from '../utils/ApiError.js';

const createVariant = async (data) => {
  const variant = await Variant.create(data);
  return new ApiResponse({
    status: 201,
    data: variant,
    message: 'Variant created successfully',
  });
};

const getVariantById = async (id) => {
  const variant = await Variant.findById(id).populate('product');
  if (!variant) throw new ApiError(404, 'Variant not found');

  return new ApiResponse({
    status: 200,
    data: variant,
    message: 'Variant retrieved successfully',
  });
};

const getVariants = async (filter = {}, options = {}) => {
  const variants = await Variant.find(filter)
    .populate('product')
    .skip(options.skip || 0)
    .limit(options.limit || 10)
    .sort(options.sort || { createdAt: -1 });

  return new ApiResponse({
    status: 200,
    data: variants,
    message: 'Variants retrieved successfully',
  });
};

const updateVariant = async (id, data) => {
  const variant = await Variant.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!variant) throw new ApiError(404, 'Variant not found');

  return new ApiResponse({
    status: 200,
    data: variant,
    message: 'Variant updated successfully',
  });
};

const deleteVariant = async (id) => {
  const variant = await Variant.findByIdAndDelete(id);
  if (!variant) throw new ApiError(404, 'Variant not found');

  return new ApiResponse({
    status: 200,
    data: variant,
    message: 'Variant deleted successfully',
  });
};

export default {
  createVariant,
  getVariantById,
  getVariants,
  updateVariant,
  deleteVariant,
};