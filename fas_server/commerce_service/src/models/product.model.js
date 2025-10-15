import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [200, "Product name cannot exceed 200 characters"],
      index: true,
    },
    shortDescription: {
      type: String,
      required: [true, "Short description is required"],
      trim: true,
      maxlength: [500, "Short description cannot exceed 500 characters"],
    },
    longDescription: {
      type: String,
      required: [true, "Long description is required"],
      trim: true,
      maxlength: [5000, "Long description cannot exceed 5000 characters"],
    },
    brand: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: [true, "Brand reference is required"],
      index: true,
    },
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: [true, "At least one category is required"],
      },
    ],
    tags: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag",
      },
    ],
    // Giảm số lượng ảnh ở product level, ưu tiên dùng variant images để tiết kiệm bộ nhớ
    primaryImage: {
      type: String,
      default: "",
    },
    secondaryImages: {
      type: [String],
      default: [],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    // Thêm cached price để tối ưu performance
    cachedPrice: {
      min: { type: Number, default: 0 },
      max: { type: Number, default: 0 },
      currency: { type: String, default: "VND" }
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    metaTitle: {
      type: String,
      trim: true,
      maxlength: [200, "Meta title cannot exceed 200 characters"],
    },
    metaDescription: {
      type: String,
      trim: true,
      maxlength: [500, "Meta description cannot exceed 500 characters"],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
ProductSchema.index({ "categories": 1 });
ProductSchema.index({ "tags": 1 });
ProductSchema.index({ createdAt: -1 });
ProductSchema.index({ "cachedPrice.min": 1, "cachedPrice.max": 1 });

ProductSchema.index({
  name: "text",
  shortDescription: "text",
  longDescription: "text",
});

// Virtuals
ProductSchema.virtual("displayName").get(function () {
  return this.name;
});

ProductSchema.virtual("variants", {
  ref: "Variant",
  localField: "_id",
  foreignField: "product",
});

ProductSchema.virtual("reviews", {
  ref: "Review",
  localField: "_id",
  foreignField: "product",
});

// Virtual cho tất cả ảnh (product + variants)
ProductSchema.virtual("allImages").get(function () {
  const productImages = [
    this.primaryImage, 
    ...(this.secondaryImages || [])
  ].filter(img => img && img !== "");
  
  return productImages;
});

// Virtual cho giá hiển thị
ProductSchema.virtual("displayPrice").get(function () {
  if (this.cachedPrice.min === this.cachedPrice.max) {
    return this.cachedPrice.min;
  }
  return {
    min: this.cachedPrice.min,
    max: this.cachedPrice.max,
    formatted: `${this.cachedPrice.min.toLocaleString()}₫ - ${this.cachedPrice.max.toLocaleString()}₫`
  };
});

ProductSchema.virtual("hasMultiplePrices").get(function () {
  return this.cachedPrice.min !== this.cachedPrice.max;
});

// Pre-save hook
ProductSchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = this.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }

  if (!this.metaTitle) {
    this.metaTitle = this.name;
  }
  if (!this.metaDescription) {
    this.metaDescription = this.shortDescription.slice(0, 160);
  }

  next();
});

// Static methods
ProductSchema.statics.findBySlug = function (slug) {
  return this.findOne({ slug, isActive: true })
    .populate("brand")
    .populate("categories")
    .populate("tags");
};

ProductSchema.statics.findActive = function () {
  return this.find({ isActive: true })
    .populate("brand")
    .populate("categories")
    .populate("tags");
};

ProductSchema.statics.findFeatured = function () {
  return this.find({ isFeatured: true, isActive: true })
    .populate("brand")
    .populate("categories")
    .populate("tags");
};

ProductSchema.statics.findByCategory = function (categoryId) {
  return this.find({ categories: categoryId, isActive: true })
    .populate("brand")
    .populate("categories")
    .populate("tags");
};

ProductSchema.statics.findByBrand = function (brandId) {
  return this.find({ brand: brandId, isActive: true })
    .populate("brand")
    .populate("categories")
    .populate("tags");
};

ProductSchema.statics.searchProducts = function (query) {
  return this.find({
    isActive: true,
    $text: { $search: query },
  })
    .populate("brand")
    .populate("categories")
    .populate("tags")
    .sort({ score: { $meta: "textScore" } });
};

// Method để cập nhật cached price
ProductSchema.methods.updateCachedPrice = async function () {
  const Variant = mongoose.model("Variant");
  const variants = await Variant.find({ 
    product: this._id, 
    isActive: true 
  });
  
  if (variants.length > 0) {
    const prices = variants.map(v => v.price);
    this.cachedPrice.min = Math.min(...prices);
    this.cachedPrice.max = Math.max(...prices);
  } else {
    this.cachedPrice.min = 0;
    this.cachedPrice.max = 0;
  }
  
  return this.save();
};

ProductSchema.methods.softDelete = function () {
  this.isActive = false;
  return this.save();
};

ProductSchema.methods.restore = function () {
  this.isActive = true;
  return this.save();
};

ProductSchema.methods.feature = function () {
  this.isFeatured = true;
  return this.save();
};

ProductSchema.methods.unfeature = function () {
  this.isFeatured = false;
  return this.save();
};

ProductSchema.methods.addToCategory = function (categoryId) {
  if (!this.categories.includes(categoryId)) {
    this.categories.push(categoryId);
  }
  return this.save();
};

ProductSchema.methods.removeFromCategory = function (categoryId) {
  this.categories = this.categories.filter(
    (cat) => cat.toString() !== categoryId.toString()
  );
  return this.save();
};

const Product = mongoose.model("Product", ProductSchema);
export default Product;