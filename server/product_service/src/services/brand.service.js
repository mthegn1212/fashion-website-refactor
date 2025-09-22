import Brand from '../models/brand.model.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';

export const createBrand = async (data) => {
  const brand = await Brand.create(data);
  return new ApiResponse(201, brand, 'Brand created');
};

export const getBrands = async () => {
  const brands = await Brand.find();
  return new ApiResponse(200, brands);
};

export const updateBrand = async (id, data) => {
  const brand = await Brand.findByIdAndUpdate(id, data, { new: true });
  if (!brand) throw new ApiError(404, 'Brand not found');
  return new ApiResponse(200, brand, 'Brand updated');
};

export const deleteBrand = async (id) => {
  const brand = await Brand.findByIdAndDelete(id);
  if (!brand) throw new ApiError(404, 'Brand not found');
  return new ApiResponse(200, brand, 'Brand deleted');
};