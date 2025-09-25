import Category from '../models/category.model.js';
import ApiResponse from '../utils/Api.response.js';
import ApiError from '../utils/ApiError.js';

export const createCategory = async (data) => {
  const category = await Category.create(data);
  return new ApiResponse(201, category, 'Category created');
};

export const getCategories = async () => {
  const categories = await Category.find();
  return new ApiResponse(200, categories);
};

export const updateCategory = async (id, data) => {
  const category = await Category.findByIdAndUpdate(id, data, { new: true });
  if (!category) throw new ApiError(404, 'Category not found');
  return new ApiResponse(200, category, 'Category updated');
};

export const deleteCategory = async (id) => {
  const category = await Category.findByIdAndDelete(id);
  if (!category) throw new ApiError(404, 'Category not found');
  return new ApiResponse(200, category, 'Category deleted');
};

export default {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
}