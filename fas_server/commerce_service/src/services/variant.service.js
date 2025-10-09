import Variant from '../models/variant.model.js';
import ApiResponse from "../utils/apiResponse.js";
import ApiError from '../utils/ApiError.js';
import Product from "../models/product.model.js";
import cloudinary from "../config/cloudinary.js";
import fs from 'fs';

const createVariant = async (data, files = []) => {
  let uploadedImages = [];
  
  try {
    // Upload multiple images to Cloudinary
    if (files && files.length > 0) {
      for (const file of files) {
        try {
          const result = await cloudinary.uploader.upload(file.path, {
            folder: "variants",
            transformation: [
              { width: 800, height: 800, crop: "limit" },
              { quality: "auto" },
            ],
          });

          uploadedImages.push(result.secure_url);

          // Xóa file tạm sau khi upload thành công
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
            console.log('✓ Deleted temp file in variant service:', file.path);
          }
        } catch (uploadError) {
          console.error('✗ Error uploading variant image:', uploadError);
          // Vẫn tiếp tục xóa file tạm dù upload lỗi
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
          throw new Error(`Variant image upload failed: ${uploadError.message}`);
        }
      }
    }

    console.log('Creating variant with data:', data);

    const variantData = {
      product: data.product,
      size: data.size?.trim().toUpperCase(),
      color: data.color?.trim(),
      type: data.type?.trim(),
      price: data.price,
      stock: data.stock || 0,
      images: uploadedImages.length > 0 ? uploadedImages : (data.images || []),
      sku: data.sku?.trim().toUpperCase(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Validate required fields
    if (!variantData.product) {
      throw new Error('Product reference is required');
    }
    if (!variantData.size) {
      throw new Error('Size is required');
    }
    if (!variantData.color) {
      throw new Error('Color is required');
    }
    if (!variantData.price || variantData.price < 0) {
      throw new Error('Valid price is required');
    }
    if (variantData.stock < 0) {
      throw new Error('Stock cannot be negative');
    }
    if (!variantData.images.length) {
      throw new Error('At least one image is required');
    }

    // Check if product exists
    const productExists = await Product.findById(variantData.product);
    if (!productExists) {
      throw new Error('Product not found');
    }

    // Check for duplicate variant (same product, size, color, type)
    const existingVariant = await Variant.findOne({
      product: variantData.product,
      size: variantData.size,
      color: { $regex: new RegExp(`^${variantData.color}$`, 'i') }, // Case insensitive
      $or: [
        { type: variantData.type || { $exists: false } },
        { type: variantData.type }
      ]
    });
    
    if (existingVariant) {
      throw new Error(`Variant with size ${variantData.size}, color ${variantData.color} and type ${variantData.type || 'standard'} already exists for this product`);
    }

    // Check for duplicate SKU if provided
    if (variantData.sku) {
      const existingSku = await Variant.findOne({ 
        sku: { $regex: new RegExp(`^${variantData.sku}$`, 'i') } 
      });
      if (existingSku) {
        throw new Error('SKU already exists');
      }
    }

    const variant = await Variant.create(variantData);
    
    console.log('Variant created successfully:', variant._id);
    
    return variant;
  } catch (error) {
    console.error('Error in createVariant service:', error);
    
    // Xóa ảnh đã upload trên Cloudinary nếu có lỗi
    if (uploadedImages.length > 0) {
      console.log('Cleaning up uploaded variant images due to error...');
      // Có thể thêm logic xóa ảnh trên Cloudinary nếu cần
    }
    
    // Handle duplicate key errors
    if (error.code === 11000) {
      if (error.keyPattern?.sku) {
        throw new Error('SKU already exists');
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