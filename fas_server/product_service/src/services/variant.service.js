import Variant from '../models/variant.model.js';
import ApiResponse from '../utils/Api.response.js';
import ApiError from '../utils/ApiError.js';

const createVariant = async (data) => {
  const variant = await Variant.create(data);
  return new ApiResponse(201, variant, 'Variant created');
};

const getVariantById = async (id) => {
  const variant = await Variant.findById(id).populate('product');
  if (!variant) throw new ApiError(404, 'Variant not found');
  return new ApiResponse(200, variant);
};

const getVariants = async (filter, options) => {
  const variants = await Variant.find(filter)
    .populate('product')
    .skip(options.skip)
    .limit(options.limit)
    .sort(options.sort);
  return new ApiResponse(200, variants);
};

const updateVariant = async (id, data) => {
  const variant = await Variant.findByIdAndUpdate(id, data, { new: true });
  if (!variant) throw new ApiError(404, 'Variant not found');
  return new ApiResponse(200, variant, 'Variant updated');
};

const deleteVariant = async (id) => {
  const variant = await Variant.findByIdAndDelete(id);
  if (!variant) throw new ApiError(404, 'Variant not found');
  return new ApiResponse(200, variant, 'Variant deleted');
};

export default {
  createVariant,
  getVariantById,
  updateVariant,
  getVariants,
  deleteVariant,
}