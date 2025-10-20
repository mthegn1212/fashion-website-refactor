import Product from "../models/product.model.js";
import Variant from "../models/variant.model.js";

import ApiError from "../utils/ApiError.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

class ProductService {
  async getProducts() {
    // Execute query
    const products = await Product.find().populate("brand category tags");
    return products;
  }

  async getProductsPagnition(filter = {}, options = {}) {
    const {
      page = 1,
      limit = 10,
      sort = "-createdAt",
      category,
      brand,
      minPrice,
      maxPrice,
      featured,
      search,
    } = options;

    // Build query
    let query = { isActive: true };

    if (category) query.category = category;
    if (brand) query.brand = brand;
    if (featured !== undefined) query.isFeatured = featured === "true";

    // Price range filter
    if (minPrice || maxPrice) {
      query["cachedPrice.min"] = {};
      query["cachedPrice.max"] = {};
      if (minPrice) query["cachedPrice.min"].$gte = parseInt(minPrice);
      if (maxPrice) query["cachedPrice.max"].$lte = parseInt(maxPrice);
    }

    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Execute query
    const products = await Product.find(query)
      .populate("brand category tags")
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .lean();

    // Build enhanced products list (ensure image consistency and compute derived fields)
    const enhancedProducts = await Promise.all(
      products.map(async (product) => {
        const variants = await Variant.find({
          product: product._id,
          isActive: true,
        });

        return {
          ...product,
          variantsCount: variants.length,
          inStock: variants.some((v) => v.stock > 0),
          displayPrice: this.formatDisplayPrice(product.cachedPrice),
          allImages: this.getAllProductImages(product, variants),
        };
      })
    );

    // Total count for pagination
    const total = await Product.countDocuments(query);

    return {
      products: enhancedProducts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  // Get single product với đầy đủ thông tin
  async getProductById(id) {
    const product = await Product.findById(id)
      .populate("brand category tags")
      .populate({
        path: "variants",
        match: { isActive: true },
      });

    if (!product) {
      throw new ApiError(404, "Product not found");
    }

    // Cập nhật cached price nếu cần
    // If cachedPrice is empty, attempt to update from variants
    if (product.cachedPrice?.min === 0 && product.cachedPrice?.max === 0) {
      await product.updateCachedPrice();
      await product.populate("variants");
    }

    // Enhanced product data
    const enhancedProduct = {
      ...product.toObject(),
      displayPrice: this.formatDisplayPrice(product.cachedPrice),
      allImages: this.getAllProductImages(product, product.variants || []),
      variants: product.variants?.map((variant) => ({
        ...variant.toObject(),
        formattedPrice: variant.formattedPrice,
        stockStatus: variant.stockStatus,
        isInStock: variant.isInStock,
      })),
    };

    return enhancedProduct;
  }

  // Get product by slug
  async getProductBySlug(slug) {
    const product = await Product.findOne({ slug, isActive: true })
      .populate("brand category tags")
      .populate({
        path: "variants",
        match: { isActive: true },
      });

    if (!product) {
      throw new ApiError(404, "Product not found");
    }

    return this.getProductById(product._id);
  }

  // Create product với xử lý ảnh thông minh
  async createProduct(data, files = []) {
    let uploadedImages = [];
    try {
      if (files && files.length > 0) {
        uploadedImages = await this.uploadImages(files, "products");
      }

      const productData = this.prepareProductData(data, uploadedImages);
      const product = await Product.create(productData);

      console.log("Product created successfully:", product._id);
      return product;
    } catch (error) {
      // Cleanup uploaded images on error
      if (uploadedImages.length > 0) {
        await this.cleanupImages(uploadedImages);
      }
      throw error;
    }
  }

  // Update block product ==> isactive
  async isActiveProduct(id, isActive) {
    const product = await Product.findById(id);
    if (!product) {
      throw new ApiError(404, "Product not found");
    }
    product.isActive = isActive;
    product.save();

    // Also soft delete all variants
    await Variant.updateMany({ product: id }, { isActive: isActive });
    return product;
  }

  // Update product
  async updateProduct(id, data, files = []) {
    const product = await Product.findById(id);
    if (!product) {
      throw new ApiError(404, "Product not found");
    }

    let newImages = [];
    try {
      if (files && files.length > 0) {
        newImages = await this.uploadImages(files, "products");
      }

      // Normalize keepImages from incoming form data (support keepImages, keepImages[] or comma-separated string)
      let keepImages = [];
      if (data.keepImages) {
        if (Array.isArray(data.keepImages)) keepImages = data.keepImages;
        else if (typeof data.keepImages === "string") {
          keepImages = data.keepImages
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
        }
      }
      if (data["keepImages[]"]) {
        const k = data["keepImages[]"];
        if (Array.isArray(k)) keepImages = keepImages.concat(k);
        else if (typeof k === "string")
          keepImages = keepImages.concat(
            k
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          );
      }

      // Build final images list: kept existing URLs + newly uploaded images
      const existingImages = [
        product.image,
        ...(Array.isArray(product.images) ? product.images : []),
      ].filter(Boolean);
      const finalImages = [...keepImages, ...newImages].filter(Boolean);

      const updateData = this.prepareProductData(data, finalImages, product);

      const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      });

      // Cleanup images that existed before but were not kept
      try {
        const removed = existingImages.filter(
          (img) => !finalImages.includes(img)
        );
        if (removed.length > 0) {
          await this.cleanupImages(removed);
        }
      } catch (cleanupErr) {
        console.error("Error cleaning removed product images:", cleanupErr);
      }

      if (data.variants || data.price) {
        await updatedProduct.updateCachedPrice();
      }

      return updatedProduct;
    } catch (error) {
      if (newImages.length > 0) {
        await this.cleanupImages(newImages);
      }
      throw error;
    }
  }

  // Delete product (soft delete)
  async deleteProduct(id) {
    const product = await Product.findById(id);
    if (!product) {
      throw new ApiError(404, "Product not found");
    }

    // Soft delete product và variants
    product.isActive = false;
    await product.save();

    // Also soft delete all variants
    await Variant.updateMany({ product: id }, { isActive: false });

    return product;
  }

  async addProductImages(productId, files = []) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new ApiError(404, "Product not found");
    }

    if (files.length === 0) {
      throw new ApiError(400, "No images provided");
    }

    const uploadedImages = await this.uploadImages(files, "products");

    // Nếu chưa có primary image, set ảnh đầu tiên làm primary
    if (!product.primaryImage) {
      product.primaryImage = uploadedImages[0];
      product.secondaryImages = uploadedImages.slice(1);
    } else {
      // Thêm vào secondary images
      product.secondaryImages = [
        ...(product.secondaryImages || []),
        ...uploadedImages,
      ].slice(0, 3); // Giới hạn 3 secondary images
    }

    await product.save();
    return product;
  }

  // THÊM: Method để set primary image
  async setPrimaryImage(productId, imageUrl) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new ApiError(404, "Product not found");
    }

    // Kiểm tra imageUrl có tồn tại trong images không
    const allImages = [
      product.primaryImage,
      ...(product.secondaryImages || []),
    ].filter((img) => img && img !== "");

    if (!allImages.includes(imageUrl)) {
      throw new ApiError(400, "Image not found in product images");
    }

    // Nếu imageUrl đã là primary, không làm gì
    if (product.primaryImage === imageUrl) {
      return product;
    }

    // Chuyển primary hiện tại vào secondary (nếu có)
    const newSecondary = allImages.filter((img) => img !== imageUrl);

    product.primaryImage = imageUrl;
    product.secondaryImages = newSecondary;

    await product.save();
    return product;
  }

  formatDisplayPrice(priceRange) {
    if (!priceRange || priceRange.min === 0) {
      return { formatted: "Liên hệ", min: 0, max: 0 };
    }

    if (priceRange.min === priceRange.max) {
      return {
        formatted: `${priceRange.min.toLocaleString()}₫`,
        min: priceRange.min,
        max: priceRange.max,
      };
    }

    return {
      formatted: `${priceRange.min.toLocaleString()}₫ - ${priceRange.max.toLocaleString()}₫`,
      min: priceRange.min,
      max: priceRange.max,
    };
  }

  getAllProductImages(product, variants) {
    // Build images list from product.image and product.images[]
    const productImages = [
      product.image || "",
      ...(Array.isArray(product.images) ? product.images : []),
    ].filter((img) => img && img !== "");

    const variantImages = (variants || [])
      .flatMap((v) => (Array.isArray(v.images) ? v.images : []))
      .filter((img) => img && img !== "");

    // Combine và loại bỏ duplicate
    const allImages = [...new Set([...productImages, ...variantImages])];

    // Ensure main image is first (nếu có)
    const sortedImages = allImages.sort((a, b) => {
      if (a === product.image) return -1;
      if (b === product.image) return 1;
      return 0;
    });

    return sortedImages.slice(0, 10);
  }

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
        console.error("Error uploading image:", uploadError);
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
        throw new Error(`Image upload failed: ${uploadError.message}`);
      }
    }

    return uploadedImages;
  }

  async removeProductImage(productId, imageUrl) {
    const product = await Product.findById(productId);
    if (!product) {
      throw new ApiError(404, "Product not found");
    }

    // Kiểm tra nếu đây là ảnh chính
    if (product.image === imageUrl) {
      throw new ApiError(
        400,
        "Cannot remove primary image. Set another image as primary first."
      );
    }

    // Xóa khỏi images list nếu có
    product.images = (
      Array.isArray(product.images) ? product.images : []
    ).filter((img) => img !== imageUrl);

    await product.save();
    return product;
  }

  prepareProductData(data, newImages = [], existingProduct = null) {
    const productData = {
      name: data.name?.trim(),
      shortDescription: data.shortDescription?.trim(),
      longDescription: data.longDescription?.trim(),
      brand: data.brand,
      category: data.category,
      isActive: data.isActive,
      tags: data.tags || [],
      isFeatured: data.isFeatured == "true",
    };

    if (newImages.length > 0) {
      productData.image = newImages[0];
      if (newImages.length > 1) productData.images = newImages.slice(1);
    } else if (existingProduct) {
      // Giữ nguyên ảnh cũ khi update
      productData.image = existingProduct.image || "";
    } else {
      // Tạo mới không có ảnh
      productData.image = "";
    }

    this.validateProductData(productData);

    return productData;
  }

  validateProductData(data) {
    if (!data.name) throw new Error("Product name is required");
    if (!data.shortDescription)
      throw new Error("Short description is required");
    if (!data.longDescription) throw new Error("Long description is required");
    if (!data.brand) throw new Error("Brand is required");
    if (!data.category) {
      throw new Error("At least one category is required");
    }
  }

  async cleanupImages(imageUrls) {
    if (!imageUrls || imageUrls.length === 0) return;

    console.log("Cleaning up Cloudinary images:", imageUrls);

    try {
      // Lấy public_ids từ URLs
      const publicIds = imageUrls
        .map((url) => {
          const matches = url.match(/\/upload\/(?:v\d+\/)?(.+?)\.\w+$/);
          return matches ? matches[1] : null;
        })
        .filter(Boolean);

      if (publicIds.length > 0) {
        // Xóa hàng loạt trên Cloudinary
        const result = await cloudinary.api.delete_resources(publicIds);
        console.log("Cleaned up images from Cloudinary:", result);
      }
    } catch (error) {
      console.error("Error cleaning up images from Cloudinary:", error);
      // Không throw error để không ảnh hưởng đến flow chính
    }
  }
}

export default new ProductService();
