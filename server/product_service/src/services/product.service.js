import Product from '../models/product.model.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';

export const createProduct = async (data) => {
  const product = await Product.create(data);
  return new ApiResponse(201, product, 'Product created');
};

export const getProductById = async (id) => {
  const product = await Product.findById(id)
    .populate('brand categories tags');
  if (!product) throw new ApiError(404, 'Product not found');
  return new ApiResponse(200, product);
};

export const getProducts = async (filter, options) => {
  const products = await Product.find(filter)
    .populate('brand categories tags')
    .skip(options.skip)
    .limit(options.limit)
    .sort(options.sort);
  return new ApiResponse(200, products);
};

export const updateProduct = async (id, data) => {
  const product = await Product.findByIdAndUpdate(id, data, { new: true });
  if (!product) throw new ApiError(404, 'Product not found');
  return new ApiResponse(200, product, 'Product updated');
};

export const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) throw new ApiError(404, 'Product not found');
  return new ApiResponse(200, product, 'Product deleted');
};