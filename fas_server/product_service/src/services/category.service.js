import Category from "../models/category.model.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/ApiError.js";

const createCategory = async (data) => {
  const categoryData = {
    name: data.name,
    description: data.description || "",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const category = await Category.create(categoryData);
  return new ApiResponse(201, category, "Category created successfully");
};

const getCategories = async () => {
  const categories = await Category.find();
  return new ApiResponse({
    status: 200,
    data: categories,
    message: "Categories retrieved successfully",
  });
};

const updateCategory = async (id, data) => {
  const category = await Category.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!category) throw new ApiError(404, "Category not found");

  return new ApiResponse({
    status: 200,
    data: category,
    message: "Category updated successfully",
  });
};

const deleteCategory = async (id) => {
  const category = await Category.findByIdAndDelete(id);
  if (!category) throw new ApiError(404, "Category not found");

  return new ApiResponse({
    status: 200,
    data: category,
    message: "Category deleted successfully",
  });
};

export default {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
};