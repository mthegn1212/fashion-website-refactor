import mongoose from "mongoose";

const BrandSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Brand name is required"],
      unique: true,
      trim: true,
      maxlength: [100, "Brand name cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    image: {
      url: {
        type: String,
        validate: {
          validator: function (v) {
            return !v || /^https?:\/\/.+/.test(v);
          },
          message: "Invalid image URL format",
        },
      },
      public_id: {
        type: String,
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Index cho search và performance
BrandSchema.index({ name: 1 });
BrandSchema.index({ slug: 1 });
BrandSchema.index({ isActive: 1 });
BrandSchema.index({ createdAt: -1 });

// Virtual để tạo slug từ name
BrandSchema.virtual("displayName").get(function () {
  return this.name;
});

// Pre-save middleware để tạo slug
BrandSchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }
  next();
});

// Static methods
BrandSchema.statics.findBySlug = function (slug) {
  return this.findOne({ slug, isActive: true });
};

BrandSchema.statics.findActive = function () {
  return this.find({ isActive: true });
};

// Instance methods
BrandSchema.methods.softDelete = function () {
  this.isActive = false;
  return this.save();
};

BrandSchema.methods.restore = function () {
  this.isActive = true;
  return this.save();
};

const Brand = mongoose.model("Brand", BrandSchema);

export default Brand;
