import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: [true, "Product reference is required"],
    },
    size: {
      type: String,
      required: [true, "Size is required"],
      trim: true,
      uppercase: true,
    },
    color: {
      type: String,
      required: [true, "Color is required"],
      trim: true,
    },
    type: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    stock: {
      type: Number,
      required: [true, "Stock is required"],
      min: [0, "Stock cannot be negative"],
      default: 0,
    },
    images: {
      type: [String],
      validate: {
        validator: function (arr) {
          return arr.length >= 1 && arr.length <= 5;
        },
        message: "Variant must have 1-5 images",
      },
    },
    sku: {
      type: String,
      unique: true,
      trim: true,
      uppercase: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

VariantSchema.index({ product: 1 });
VariantSchema.index({ size: 1 });
VariantSchema.index({ color: 1 });
VariantSchema.index({ sku: 1 });
VariantSchema.index({ isActive: 1 });
VariantSchema.index({ price: 1 });
VariantSchema.index({ createdAt: -1 });

VariantSchema.virtual("displayName").get(function () {
  return `${this.color} ${this.size} - ${this.type || "Standard"}`;
});

VariantSchema.virtual("isInStock").get(function () {
  return this.stock > 0;
});

VariantSchema.virtual("stockStatus").get(function () {
  if (this.stock === 0) return "out-of-stock";
  if (this.stock < 10) return "low-stock";
  return "in-stock";
});

VariantSchema.pre("save", function (next) {
  // Generate SKU if not provided
  if (!this.sku) {
    this.sku = `VAR-${this.product.toString().slice(-6)}-${this.color
      .slice(0, 3)
      .toUpperCase()}-${this.size.toUpperCase()}`;
  }
  next();
});

VariantSchema.statics.findByProduct = function (productId) {
  return this.find({ product: productId, isActive: true });
};

VariantSchema.statics.findInStock = function () {
  return this.find({ stock: { $gt: 0 }, isActive: true });
};

VariantSchema.statics.findBySku = function (sku) {
  return this.findOne({ sku, isActive: true });
};

VariantSchema.methods.softDelete = function () {
  this.isActive = false;
  return this.save();
};

VariantSchema.methods.restore = function () {
  this.isActive = true;
  return this.save();
};

VariantSchema.methods.updateStock = function (quantity) {
  this.stock += quantity;
  if (this.stock < 0) this.stock = 0;
  return this.save();
};

const Variant = mongoose.model("Variant", VariantSchema);
export default Variant;