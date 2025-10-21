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

      // Determine variants to create based on provided attributes or legacy size/color fields
      // 1) If data.attributes provided (array or JSON), treat as single variant or array of variants
      // 2) Else if data.size or data.color provided, build combinations

      const variantsToCreate = [];

      // Helper to parse attributes field
      const parseAttributesField = (attrField) => {
        if (!attrField) return null;
        if (Array.isArray(attrField)) return attrField;
        if (typeof attrField === "string") {
          try {
            return JSON.parse(attrField);
          } catch (e) {
            return null;
          }
        }
        return null;
      };

      const providedAttributes = parseAttributesField(data.attributes);
      if (providedAttributes) {
        // Could be either a single attributes array (for one variant) or an array of attribute-arrays for multiple variants
        // Normalize: if first element has name/value -> single variant
        if (
          providedAttributes.length > 0 &&
          providedAttributes[0] &&
          providedAttributes[0].name !== undefined &&
          providedAttributes[0].value !== undefined
        ) {
          variantsToCreate.push({ attributes: providedAttributes });
        } else {
          // array of variants
          for (const pa of providedAttributes) {
            if (Array.isArray(pa)) variantsToCreate.push({ attributes: pa });
          }
        }
      } else {
        // legacy: support size and color fields
        const sizes = Array.isArray(data.size)
          ? data.size.map((s) => String(s).trim()).filter(Boolean)
          : typeof data.size === "string"
          ? data.size
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [];
        const colors = Array.isArray(data.color)
          ? data.color.map((c) => String(c).trim()).filter(Boolean)
          : typeof data.color === "string"
          ? data.color
              .split(",")
              .map((c) => c.trim())
              .filter(Boolean)
          : [];

        if (sizes.length === 0 && colors.length === 0) {
          throw new ApiError(
            400,
            "attributes or size/color is required to create variant(s)"
          );
        }

        // Build cartesian combinations of sizes x colors (if both present) or single-dimension
        const cartesian = (arr) =>
          arr.reduce((a, b) =>
            a.flatMap((d) => b.map((e) => [...(Array.isArray(d) ? d : [d]), e]))
          );

        const lists = [];
        if (sizes.length > 0)
          lists.push(sizes.map((s) => ({ name: "Size", value: s })));
        if (colors.length > 0)
          lists.push(colors.map((c) => ({ name: "Color", value: c })));

        const combos = lists.length === 0 ? [] : cartesian(lists);
        for (const combo of combos) {
          variantsToCreate.push({ attributes: combo });
        }
      }

      const created = [];
      for (const v of variantsToCreate) {
        const variantPayload = { ...data, attributes: v.attributes };
        const variantData = await this.prepareVariantData(
          variantPayload,
          uploadedImages
        );

        // Compute canonical attributesKey for duplicate check
        variantData.attributesKey = (variantData.attributes || [])
          .map(
            (a) =>
              `${String(a.name).trim().toLowerCase()}:${String(a.value)
                .trim()
                .toLowerCase()}`
          )
          .join("|");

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
      attributes: Array.isArray(data.attributes) ? data.attributes : [],
      price: data.price !== undefined ? parseFloat(data.price) : undefined,
      cost: data.cost !== undefined ? parseFloat(data.cost) : undefined,
      stock: data.stock !== undefined ? parseInt(data.stock) || 0 : 0,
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
    if (!Array.isArray(data.attributes) || data.attributes.length === 0)
      throw new Error("Attributes array is required for variant");
    if (
      data.price === undefined ||
      data.price === null ||
      isNaN(data.price) ||
      data.price < 0
    )
      throw new Error("Valid price is required");
    if (data.stock < 0) throw new Error("Stock cannot be negative");
  }

  async checkDuplicateVariant(variantData, excludeId = null) {
    // Use attributesKey uniqueness first
    const query = {
      product: variantData.product,
    };
    const key =
      variantData.attributesKey ||
      (variantData.attributes || [])
        .map(
          (a) =>
            `${String(a.name).trim().toLowerCase()}:${String(a.value)
              .trim()
              .toLowerCase()}`
        )
        .join("|");

    if (key) query.attributesKey = key;

    if (excludeId) query._id = { $ne: excludeId };

    const existingVariant = await Variant.findOne(query);
    if (existingVariant) {
      throw new Error(
        "Variant with the same attribute combination already exists for this product"
      );
    }

    // Check SKU uniqueness if provided
    if (variantData.sku) {
      const skuQuery = {
        sku: { $regex: new RegExp(`^${variantData.sku}$`, "i") },
      };
      if (excludeId) skuQuery._id = { $ne: excludeId };
      const existingSku = await Variant.findOne(skuQuery);
      if (existingSku) throw new Error("SKU already exists");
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
