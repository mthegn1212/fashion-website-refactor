import Brand from "../models/brand.model.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/ApiError.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

const brandService = {
  createBrand: async (data, file = null) => {
    try {
      let imageData = null;
      if (file) {
        // Upload lên Cloudinary
        const result = await cloudinary.uploader.upload(file.path, {
          folder: "brands",
          transformation: [
            { width: 400, height: 400, crop: "limit" },
            { quality: "auto" },
          ],
        });

        imageData = {
          url: result.secure_url,
          public_id: result.public_id,
        };

        // Xóa file tạm
        fs.unlinkSync(file.path);
      }

      // Tạo brand data
      const brandData = {
        name: data.name,
        description: data.description || "",
        image: imageData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const brand = await Brand.create(brandData);
      return brand;
    } catch (error) {
      throw new ApiError(401, "Brand already existed!");
    }
  },

  // Lấy tất cả brands page
  getBrands: async () => {
    try {
      const brands = await Brand.find();
      return brands;
    } catch (error) {
      throw new ApiError(500, "Error retrieving brands", error.message);
    }
  },

  // Lấy tất cả brands page
  // getBrands: async (query = {}) => {
  //   try {
  //     const {
  //       page = 1,
  //       limit = 10,
  //       search,
  //       sortBy = "createdAt",
  //       sortOrder = "desc",
  //     } = query;

  //     // Build filter
  //     const filter = {};
  //     if (search) {
  //       filter.$or = [
  //         { name: { $regex: search, $options: "i" } },
  //         { description: { $regex: search, $options: "i" } },
  //       ];
  //     }

  //     // Build sort
  //     const sort = {};
  //     sort[sortBy] = sortOrder === "desc" ? -1 : 1;

  //     // Execute query with pagination
  //     const skip = (page - 1) * limit;
  //     const brands = await Brand.find(filter)
  //       .sort(sort)
  //       .skip(skip)
  //       .limit(parseInt(limit))
  //       .lean();

  //     const total = await Brand.countDocuments(filter);

  //     return new ApiResponse({
  //       data: brands,
  //       pagination: {
  //         current: parseInt(page),
  //         pages: Math.ceil(total / limit),
  //         total,
  //         limit: parseInt(limit),
  //       },
  //       message: "Brands retrieved successfully",
  //     });
  //   } catch (error) {
  //     throw new ApiError(500, "Error retrieving brands", error.message);
  //   }
  // },

  // Lấy brand theo ID
  getBrandById: async (id) => {
    try {
      const brand = await Brand.findById(id);
      if (!brand) {
        throw new ApiError(404, "Brand not found");
      }
      return new ApiResponse(200, brand, "Brand retrieved successfully");
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(500, "Error retrieving brand", error.message);
    }
  },

  // Cập nhật brand
  updateBrand: async (id, data, files = []) => {
    try {
      const existingBrand = await Brand.findById(id);
      if (!existingBrand) {
        throw new ApiError(404, "Brand not found");
      }

      let imageData = existingBrand.image;

      // Xử lý upload hình ảnh mới nếu có
      if (files && files.length > 0) {
        const file = files[0];

        // Xóa hình cũ trên Cloudinary nếu có
        if (existingBrand.image && existingBrand.image.public_id) {
          await cloudinary.uploader.destroy(existingBrand.image.public_id);
        }

        // Upload hình mới
        const result = await cloudinary.uploader.upload(file.path, {
          folder: "brands",
          transformation: [
            { width: 400, height: 400, crop: "limit" },
            { quality: "auto" },
          ],
        });

        imageData = {
          url: result.secure_url,
          public_id: result.public_id,
        };

        // Xóa file tạm
        fs.unlinkSync(file.path);
      }

      // Cập nhật data
      const updateData = {
        name: data.name || existingBrand.name,
        description:
          data.description !== undefined
            ? data.description
            : existingBrand.description,
        image: imageData,
        updatedAt: new Date(),
      };

      const brand = await Brand.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      });

      return new ApiResponse(200, brand, "Brand updated successfully");
    } catch (error) {
      // Cleanup file nếu có lỗi
      if (files && files.length > 0) {
        files.forEach((file) => {
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
        });
      }
      if (error instanceof ApiError) throw error;
      throw new ApiError(500, "Error updating brand", error.message);
    }
  },

  // Xóa brand
  deleteBrand: async (id) => {
    try {
      const brand = await Brand.findById(id);
      if (!brand) {
        throw new ApiError(404, "Brand not found");
      }

      // Xóa hình ảnh trên Cloudinary nếu có
      if (brand.image && brand.image.public_id) {
        await cloudinary.uploader.destroy(brand.image.public_id);
      }

      await Brand.findByIdAndDelete(id);
      return new ApiResponse(200, null, "Brand deleted successfully");
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(500, "Error deleting brand", error.message);
    }
  },

  // Cập nhật chỉ hình ảnh brand
  updateBrandImage: async (brandId, files) => {
    try {
      if (!files || files.length === 0) {
        throw new ApiError(400, "No image file provided");
      }

      const brand = await Brand.findById(brandId);
      if (!brand) {
        throw new ApiError(404, "Brand not found");
      }

      const file = files[0];

      // Xóa hình cũ nếu có
      if (brand.image && brand.image.public_id) {
        await cloudinary.uploader.destroy(brand.image.public_id);
      }

      // Upload hình mới
      const result = await cloudinary.uploader.upload(file.path, {
        folder: "brands",
        transformation: [
          { width: 400, height: 400, crop: "limit" },
          { quality: "auto" },
        ],
      });

      const imageData = {
        url: result.secure_url,
        public_id: result.public_id,
      };

      // Cập nhật brand
      brand.image = imageData;
      brand.updatedAt = new Date();
      await brand.save();

      // Xóa file tạm
      fs.unlinkSync(file.path);

      return new ApiResponse(200, brand, "Brand image updated successfully");
    } catch (error) {
      // Cleanup file nếu có lỗi
      if (files && files.length > 0) {
        files.forEach((file) => {
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
        });
      }
      if (error instanceof ApiError) throw error;
      throw new ApiError(500, "Error updating brand image", error.message);
    }
  },

  // Xóa hình ảnh brand
  removeBrandImage: async (brandId) => {
    try {
      const brand = await Brand.findById(brandId);
      if (!brand) {
        throw new ApiError(404, "Brand not found");
      }

      // Xóa hình trên Cloudinary nếu có
      if (brand.image && brand.image.public_id) {
        await cloudinary.uploader.destroy(brand.image.public_id);
      }

      // Cập nhật brand
      brand.image = null;
      brand.updatedAt = new Date();
      await brand.save();

      return new ApiResponse(200, brand, "Brand image removed successfully");
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(500, "Error removing brand image", error.message);
    }
  },
};

export default brandService;
