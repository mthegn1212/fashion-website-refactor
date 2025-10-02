import Product from '../models/product.model.js';
import ApiResponse from '../utils/apiResponse.js';
import ApiError from '../utils/ApiError.js';

const createProduct = async (data) => {
  const product = await Product.create(data);
  return new ApiResponse({
    status: 201,
    data: product,
    message: 'Product created successfully',
  });
};

const getProductById = async (id) => {
  const product = await Product.findById(id)
    .populate('brand categories tags');
  if (!product) throw new ApiError(404, 'Product not found');

  return new ApiResponse({
    status: 200,
    data: product,
    message: 'Product retrieved successfully',
  });
};

const getProducts = async (filter = {}, options = {}) => {
  const products = await Product.find(filter)
    .populate('brand categories tags')
    .skip(options.skip || 0)
    .limit(options.limit || 10)
    .sort(options.sort || { createdAt: -1 });

  return new ApiResponse({
    status: 200,
    data: products,
    message: 'Products retrieved successfully',
  });
};

const updateProduct = async (id, data) => {
  const product = await Product.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!product) throw new ApiError(404, 'Product not found');

  return new ApiResponse({
    status: 200,
    data: product,
    message: 'Product updated successfully',
  });
};

const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) throw new ApiError(404, 'Product not found');

  return new ApiResponse({
    status: 200,
    data: product,
    message: 'Product deleted successfully',
  });
};

export default {
  createProduct,
  getProductById,
  getProducts,
  updateProduct,
  deleteProduct,
};