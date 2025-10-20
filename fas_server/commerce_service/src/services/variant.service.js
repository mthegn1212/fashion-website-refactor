import Variant from "../models/variant.model.js";
import Product from "../models/product.model.js";
import ApiError from "../utils/ApiError.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

class VariantService {
  // Create variant với auto-update product cache
  async createVariant(data, files = []) {
    let uploadedImages = [];

    try {
      // Check if product exists and is active
      const product = await Product.findOne({
        _id: data.product,
        isActive: true,
      });
      if (!product) {
        throw new ApiError(404, "Product not found or inactive");
      }

      // Upload images
      if (files && files.length > 0) {
        uploadedImages = await this.uploadImages(files, "variants");
      }

      // Prepare sizes: allow array or comma-separated string
      let sizes = [];
      if (Array.isArray(data.size)) {
        sizes = data.size.map((s) => String(s).trim()).filter(Boolean);
      } else if (typeof data.size === "string") {
        // Accept comma separated values like "M, L, XL" or single "M"
        sizes = data.size
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      }

      if (sizes.length === 0) {
        throw new ApiError(400, "Size is required");
      }

      // For multiple sizes, create a variant per size
      const created = [];
      for (const size of sizes) {
        const singleData = { ...data, size };
        const variantData = await this.prepareVariantData(
          singleData,
          uploadedImages
        );

        // Check for duplicate for this size
        await this.checkDuplicateVariant(variantData);

        const variant = await Variant.create(variantData);
        created.push(variant);
      }

      // Update product's cached price once
      await product.updateCachedPrice();

      console.log(
        "Variants created successfully:",
        created.map((v) => v._id)
      );
      return created.length === 1 ? created[0] : created;
    } catch (error) {
      // Cleanup on error
      if (uploadedImages.length > 0) {
        await this.cleanupImages(uploadedImages);
      }
      throw error;
    }
  }

  // Get variant by ID
  async getVariantById(id) {
    const variant = await Variant.findById(id).populate("product");

    if (!variant) {
      throw new ApiError(404, "Variant not found");
    }

    return this.enhanceVariantData(variant);
  }

  // Get variants với filter
  async getVariants(filter = {}, options = {}) {
    const {
      page = 1,
      limit = 10,
      sort = "-createdAt",
      productId,
      inStock,
      lowStock,
    } = options;

    // Build query
    let query = { isActive: true };

    if (productId) query.product = productId;
    if (inStock === "true") query.stock = { $gt: 0 };
    if (lowStock === "true") query.stock = { $gt: 0, $lte: 10 };

    // Execute query
    const variants = await Variant.find(query)
      .populate("product")
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .lean();

    // Enhance data
    const enhancedVariants = variants.map((variant) =>
      this.enhanceVariantData(variant)
    );

    // Total count
    const total = await Variant.countDocuments(query);

    return {
      variants: enhancedVariants,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  // Update variant (support keepImages + optional new images)
  async updateVariant(id, data, files = []) {
    const variant = await Variant.findById(id);
    if (!variant) {
      throw new ApiError(404, "Variant not found");
    }

    let uploadedImages = [];
    try {
      //  Upload ảnh mới (nếu có)
      if (files && files.length > 0) {
        uploadedImages = await this.uploadImages(files, "variants");
      }

      //  Xử lý keepImages gửi từ form
      let keepImages = [];

      // hỗ trợ cả name="keepImages" và "keepImages[]"
      const keepField = data.keepImages || data["keepImages"];
      if (keepField) {
        if (Array.isArray(keepField)) {
          keepImages = keepField;
        } else if (typeof keepField === "string") {
          keepImages = keepField
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        }
      }

      const finalImages = [...keepImages, ...uploadedImages];

      //  Chuẩn bị data update (không upload ảnh ở đây)
      const updateData = await this.prepareVariantData(data, [], variant);
      updateData.images = finalImages;

      //  Kiểm tra trùng lặp nếu cần
      if (data.size || data.color || data.type) {
        await this.checkDuplicateVariant(updateData, id);
      }

      // Cập nhật variant
      const updatedVariant = await Variant.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      });

      //  Nếu có ảnh bị bỏ (ảnh cũ không còn nằm trong finalImages), xóa chúng
      const removedImages = variant.images.filter(
        (img) => !finalImages.includes(img)
      );
      if (removedImages.length > 0) {
        await this.cleanupImages(removedImages);
      }

      // // Cập nhật giá cached của product
      // const product = await Product.findById(updatedVariant.product);
      // if (product) {
      //   await product.updateCachedPrice();
      // }

      return this.enhanceVariantData(updatedVariant);
    } catch (error) {
      // rollback: xóa ảnh mới upload nếu lỗi
      if (uploadedImages.length > 0) {
        await this.cleanupImages(uploadedImages);
      }
      throw error;
    }
  }

  // Delete variant (hard delete)
  async deleteVariant(id) {
    const variant = await Variant.findById(id);
    if (!variant) {
      throw new ApiError(404, "Variant not found");
    }

    const productId = variant.product;

    // Cleanup images from cloudinary
    try {
      if (Array.isArray(variant.images) && variant.images.length > 0) {
        await this.cleanupImages(variant.images);
      }
    } catch (err) {
      console.error("Error cleaning variant images before delete:", err);
    }

    // Xóa hoàn toàn variant khỏi database
    await Variant.findByIdAndDelete(id);

    // Cập nhật giá cached của product
    const product = await Product.findById(productId);
    if (product) {
      await product.updateCachedPrice();
    }

    return { message: "Variant deleted successfully" };
  }

  // Delete variant (soft delete)
  // async deleteVariant(id) {
  //   const variant = await Variant.findById(id);
  //   if (!variant) {
  //     throw new ApiError(404, "Variant not found");
  //   }

  //   // Soft delete
  //   variant.isActive = false;
  //   await variant.save();

  //   // Update product's cached price
  //   const product = await Product.findById(variant.product);
  //   if (product) {
  //     await product.updateCachedPrice();
  //   }

  //   return variant;
  // }

  // Update stock
  async updateStock(id, quantity) {
    const variant = await Variant.findById(id);
    if (!variant) {
      throw new ApiError(404, "Variant not found");
    }

    variant.stock += quantity;
    if (variant.stock < 0) variant.stock = 0;

    await variant.save();
    return this.enhanceVariantData(variant);
  }

  // Bulk update stocks
  async bulkUpdateStocks(updates) {
    const results = [];

    for (const update of updates) {
      try {
        const variant = await this.updateStock(
          update.variantId,
          update.quantity
        );
        results.push({
          variantId: update.variantId,
          success: true,
          data: variant,
        });
      } catch (error) {
        results.push({
          variantId: update.variantId,
          success: false,
          error: error.message,
        });
      }
    }

    return results;
  }

  // Helper methods
  async uploadImages(files, folder) {
    const uploadedImages = [];

    for (const file of files) {
      try {
        const result = await cloudinary.uploader.upload(file.path, {
          folder,
          transformation: [
            { width: 800, height: 800, crop: "limit" },
            { quality: "auto" },
            { format: "webp" },
          ],
        });

        uploadedImages.push(result.secure_url);

        // Delete temp file
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      } catch (uploadError) {
        console.error("Error uploading variant image:", uploadError);
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
        throw new Error(`Variant image upload failed: ${uploadError.message}`);
      }
    }

    return uploadedImages;
  }

  async prepareVariantData(data, newImages, existingVariant = null) {
    const variantData = {
      product: data.product,
      size: data.size?.trim().toUpperCase(),
      color: data.color?.trim(),
      type: data.type?.trim(),
      price: parseFloat(data.price),
      cost: parseFloat(data.cost),
      stock: parseInt(data.stock) || 0,
      sku: data.sku?.trim().toUpperCase(),
    };

    // Handle images
    if (newImages.length > 0) {
      variantData.images = newImages;
    } else if (existingVariant && data.images) {
      variantData.images = existingVariant.images;
    }

    // Validation
    this.validateVariantData(variantData);

    return variantData;
  }

  validateVariantData(data) {
    if (!data.product) throw new Error("Product reference is required");
    if (!data.size) throw new Error("Size is required");
    if (!data.color) throw new Error("Color is required");
    if (!data.price || data.price < 0)
      throw new Error("Valid price is required");
    if (data.stock < 0) throw new Error("Stock cannot be negative");
  }

  async checkDuplicateVariant(variantData, excludeId = null) {
    const query = {
      product: variantData.product,
      size: variantData.size,
      color: { $regex: new RegExp(`^${variantData.color}$`, "i") },
      $or: [
        { type: variantData.type || { $exists: false } },
        { type: variantData.type },
      ],
    };

    if (excludeId) {
      query._id = { $ne: excludeId };
    }

    const existingVariant = await Variant.findOne(query);
    if (existingVariant) {
      throw new Error(
        `Variant with size ${variantData.size}, color ${
          variantData.color
        } and type ${
          variantData.type || "standard"
        } already exists for this product`
      );
    }

    // Check SKU uniqueness
    if (variantData.sku) {
      const skuQuery = {
        sku: { $regex: new RegExp(`^${variantData.sku}$`, "i") },
      };
      if (excludeId) skuQuery._id = { $ne: excludeId };

      const existingSku = await Variant.findOne(skuQuery);
      if (existingSku) {
        throw new Error("SKU already exists");
      }
    }
  }

  enhanceVariantData(variant) {
    return {
      ...(variant.toObject ? variant.toObject() : variant),
      formattedPrice: variant.formattedPrice,
      stockStatus: variant.stockStatus,
      isInStock: variant.isInStock,
      displayName: variant.displayName,
    };
  }

  async cleanupImages(imageUrls) {
    if (!imageUrls || imageUrls.length === 0) return;
    console.log("Cleaning up variant images:", imageUrls);
    try {
      const publicIds = imageUrls
        .map((url) => {
          const matches = url.match(/\/upload\/(?:v\d+\/)?(.+?)\.\w+$/);
          return matches ? matches[1] : null;
        })
        .filter(Boolean);

      if (publicIds.length > 0) {
        const result = await cloudinary.api.delete_resources(publicIds);
        console.log("Cloudinary cleaned:", result);
      }
    } catch (err) {
      console.error("Error cleaning up variant images:", err);
    }
  }
}

export default new VariantService();
