import mongoose from "mongoose";

const VariantSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: [true, "Product reference is required"],
      index: true,
    },
    size: {
      type: String,
      required: [true, "Size is required"],
      trim: true,
      uppercase: true,
      index: true,
    },
    color: {
      type: String,
      required: [true, "Color is required"],
      trim: true,
      index: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
      index: true,
    },
    cost: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "cost cannot be negative"],
      index: true,
    },
    stock: {
      type: Number,
      required: [true, "Stock is required"],
      min: [0, "Stock cannot be negative"],
      default: 0,
    },
    // Variant có thể có ảnh riêng
    images: {
      type: [String],
      default: [],
      validate: {
        validator: function (arr) {
          return arr.length <= 3;
        },
        message: "Variant cannot have more than 3 images",
      },
    },
    sku: {
      type: String,
      unique: true,
      trim: true,
      uppercase: true,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

VariantSchema.index({ createdAt: -1 });

// Virtuals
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

VariantSchema.virtual("formattedPrice").get(function () {
  return `${this.price.toLocaleString()}₫`;
});

// Pre-save hook
VariantSchema.pre("save", function (next) {
  if (!this.sku) {
    this.sku = `VAR-${this.product.toString().slice(-6)}-${this.color
      .slice(0, 3)
      .toUpperCase()}-${this.size.toUpperCase()}`;
  }
  next();
});

// Post-save hook để cập nhật cached price của product
// VariantSchema.post("save", async function () {
//   const Product = mongoose.model("Product");
//   await Product.findByIdAndUpdate(this.product, {
//     $set: { lastPriceUpdate: new Date() },
//   });
// });

// VariantSchema.post("findOneAndUpdate", async function () {
//   const Product = mongoose.model("Product");
//   const variant = await this.model.findOne(this.getQuery());
//   if (variant) {
//     await Product.findByIdAndUpdate(variant.product, {
//       $set: { lastPriceUpdate: new Date() },
//     });
//   }
// });

// VariantSchema.post("findOneAndDelete", async function () {
//   const Product = mongoose.model("Product");
//   const variant = await this.model.findOne(this.getQuery());
//   if (variant) {
//     await Product.findByIdAndUpdate(variant.product, {
//       $set: { lastPriceUpdate: new Date() },
//     });
//   }
// });

// Static methods
VariantSchema.statics.findByProduct = function (productId) {
  return this.find({ product: productId, isActive: true });
};

VariantSchema.statics.findInStock = function () {
  return this.find({ stock: { $gt: 0 }, isActive: true });
};

VariantSchema.statics.findBySku = function (sku) {
  return this.findOne({ sku, isActive: true });
};

VariantSchema.statics.findLowStock = function (threshold = 10) {
  return this.find({
    stock: { $gt: 0, $lte: threshold },
    isActive: true,
  });
};

// Instance methods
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
