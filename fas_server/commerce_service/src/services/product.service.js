import Product from '../models/product.model.js';
import ApiResponse from '../utils/apiResponse.js';
import ApiError from '../utils/ApiError.js';
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

const createProduct = async (data, files = []) => {
  let uploadedImages = [];
  
  try {
    // Upload multiple images to Cloudinary
    if (files && files.length > 0) {
      for (const file of files) {
        try {
          const result = await cloudinary.uploader.upload(file.path, {
            folder: "products",
            transformation: [
              { width: 800, height: 800, crop: "limit" },
              { quality: "auto" },
            ],
          });

          uploadedImages.push(result.secure_url);

          // Xóa file tạm sau khi upload thành công
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
            console.log('✓ Deleted temp file in service:', file.path);
          }
        } catch (uploadError) {
          console.error('✗ Error uploading image:', uploadError);
          // Vẫn tiếp tục xóa file tạm dù upload lỗi
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
          throw new Error(`Image upload failed: ${uploadError.message}`);
        }
      }
    }

    console.log('Creating product with data:', data);

    // Convert single category to array nếu cần
    const categories = Array.isArray(data.categories) 
      ? data.categories 
      : [data.categories];

    const productData = {
      name: data.name?.trim(),
      shortDescription: data.shortDescription?.trim(),
      longDescription: data.longDescription?.trim(),
      brand: data.brand,
      categories: categories,
      tags: data.tags || [],
      images: uploadedImages,
      metaTitle: data.metaTitle?.trim(),
      metaDescription: data.metaDescription?.trim(),
      isFeatured: data.isFeatured === 'true' || data.isFeatured === true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Validate required fields
    if (!productData.name) {
      throw new Error('Product name is required');
    }
    if (!productData.shortDescription) {
      throw new Error('Short description is required');
    }
    if (!productData.longDescription) {
      throw new Error('Long description is required');
    }
    if (!productData.brand) {
      throw new Error('Brand is required');
    }
    if (!productData.categories.length) {
      throw new Error('At least one category is required');
    }
    if (!productData.images.length) {
      throw new Error('At least one image is required');
    }

    // Check if product with same name already exists - THÊM case insensitive
    const existingProduct = await Product.findOne({ 
      name: { $regex: new RegExp(`^${productData.name}$`, 'i') } // Case insensitive
    });
    
    if (existingProduct) {
      throw new Error(`Product with name "${productData.name}" already exists. Please use a different name.`);
    }

    const product = await Product.create(productData);
    
    console.log('Product created successfully:', product._id);
    
    return product;
  } catch (error) {
    console.error('Error in createProduct service:', error);
    
    // Xóa ảnh đã upload trên Cloudinary nếu có lỗi sau khi upload
    if (uploadedImages.length > 0) {
      console.log('Cleaning up uploaded images due to error...');
      // Ở đây bạn có thể thêm logic xóa ảnh trên Cloudinary nếu cần
    }
    
    // Handle duplicate key errors
    if (error.code === 11000) {
      if (error.keyPattern?.slug) {
        throw new Error('Product with this name already exists (slug conflict)');
      }
      if (error.keyPattern?.name) {
        throw new Error('Product with this name already exists');
      }
    }
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      throw new Error(`Validation failed: ${messages.join(', ')}`);
    }
    
    throw error;
  }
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