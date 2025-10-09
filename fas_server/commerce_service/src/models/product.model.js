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
    images: {
      type: [String],
      validate: {
        validator: function (arr) {
          return arr.length >= 1 && arr.length <= 4;
        },
        message: "Product must have 1-4 images",
      },
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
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

ProductSchema.index({ "categories": 1 });
ProductSchema.index({ "tags": 1 });
ProductSchema.index({ createdAt: -1 });
ProductSchema.index({ "priceRange": 1 });

ProductSchema.index({
  name: "text",
  shortDescription: "text",
  longDescription: "text",
});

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

ProductSchema.virtual("averageRating").get(function () {
  // This would be calculated from reviews
  return 0;
});

ProductSchema.virtual("totalReviews").get(function () {
  // This would be calculated from reviews
  return 0;
});

ProductSchema.virtual("priceRange").get(function () {
  // This would be calculated from variants
  return { min: 0, max: 0 };
});

ProductSchema.virtual("totalStock").get(function () {
  // This would be calculated from variants
  return 0;
});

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

  // Generate meta fields if not provided
  if (!this.metaTitle) {
    this.metaTitle = this.name;
  }
  if (!this.metaDescription) {
    this.metaDescription = this.shortDescription.slice(0, 160);
  }

  next();
});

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