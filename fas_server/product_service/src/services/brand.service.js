import Brand from '../models/brand.model.js';
import ApiResponse from '../utils/Api.response.js';
import ApiError from '../utils/ApiError.js';

const createBrand = async (data) => {
  const brand = await Brand.create(data);
  return new ApiResponse(201, brand, 'Brand created');
};

const getBrands = async () => {
  const brands = await Brand.find();
  return new ApiResponse(200, brands);
};

const updateBrand = async (id, data) => {
  const brand = await Brand.findByIdAndUpdate(id, data, { new: true });
  if (!brand) throw new ApiError(404, 'Brand not found');
  return new ApiResponse(200, brand, 'Brand updated');
};

const deleteBrand = async (id) => {
  const brand = await Brand.findByIdAndDelete(id);
  if (!brand) throw new ApiError(404, 'Brand not found');
  return new ApiResponse(200, brand, 'Brand deleted');
};

const updateAvtBrand = async (brandId, avatar) => {
  const brand = await Brand.findById(brandId);
  if (!brand) throw new ApiError(404, "Brand not found");

  brand.avatar = avatar;
  await brand.save();

  return new ApiResponse(200, "Brand avatar updated successfully", brand);
};

export default {
  deleteBrand,
  updateAvtBrand,
  updateBrand,
  getBrands,
  createBrand
}