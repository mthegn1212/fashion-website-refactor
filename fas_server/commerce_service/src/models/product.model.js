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
    category: [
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
    image: {
      type: String,
      default: "",
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    cachedPrice: {
      min: { type: Number, default: 0 },
      max: { type: Number, default: 0 },
      currency: { type: String, default: "VND" },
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
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Indexes
ProductSchema.index({ category: 1 });
ProductSchema.index({ tags: 1 });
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

// Virtual cho ảnh (đồng bộ với field image)
ProductSchema.virtual("allImages").get(function () {
  return this.image ? [this.image] : [];
});

// Virtual hiển thị giá
ProductSchema.virtual("displayPrice").get(function () {
  if (this.cachedPrice.min === this.cachedPrice.max) {
    return `${this.cachedPrice.min.toLocaleString()}₫`;
  }
  return `${this.cachedPrice.min.toLocaleString()}₫ - ${this.cachedPrice.max.toLocaleString()}₫`;
});

// Pre-save hook tạo slug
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
  next();
});

ProductSchema.statics.findBySlug = function (slug) {
  return this.findOne({ slug, isActive: true })
    .populate("brand")
    .populate("category")
    .populate("tags");
};

ProductSchema.statics.findActive = function () {
  return this.find({ isActive: true })
    .populate("brand")
    .populate("category")
    .populate("tags");
};

ProductSchema.statics.findFeatured = function () {
  return this.find({ isFeatured: true, isActive: true })
    .populate("brand")
    .populate("category")
    .populate("tags");
};

ProductSchema.statics.findByCategory = function (categoryId) {
  return this.find({ category: categoryId, isActive: true })
    .populate("brand")
    .populate("category")
    .populate("tags");
};

ProductSchema.statics.findByBrand = function (brandId) {
  return this.find({ brand: brandId, isActive: true })
    .populate("brand")
    .populate("category")
    .populate("tags");
};

ProductSchema.statics.searchProducts = function (query) {
  return this.find({
    isActive: true,
    $text: { $search: query },
  })
    .populate("brand")
    .populate("category")
    .populate("tags")
    .sort({ score: { $meta: "textScore" } });
};
ProductSchema.methods.updateCachedPrice = async function () {
  const Variant = mongoose.model("Variant");
  const variants = await Variant.find({ product: this._id, isActive: true });

  if (variants.length > 0) {
    const prices = variants.map((v) => v.price);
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

const Product = mongoose.model("Product", ProductSchema);
export default Product;
