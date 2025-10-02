import Category from "../models/category.model.js";
import ApiError from "../utils/ApiError.js";

const createCategory = async (data) => {
  const categoryData = {
    name: data.name,
    description: data.description || "",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const category = await Category.create(categoryData);
  return category;
};

const getCategories = async () => {
  const categories = await Category.find();
  return categories;
};

const updateCategory = async (id, data) => {
  const category = await Category.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!category) throw new ApiError(404, "Category not found");

  return category;
};

const deleteCategory = async (id) => {
  const category = await Category.findByIdAndDelete(id);
  if (!category) throw new ApiError(404, "Category not found");

  return category;
};

export default {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
};
