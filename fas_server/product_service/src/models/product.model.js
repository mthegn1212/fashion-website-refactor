import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  shortDescription: { type: String, required: true },
  longDescription: { type: String, required: true },
  brand: { type: mongoose.Schema.Types.ObjectId, ref: "Brand", required: true },
  categories: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  ],
  tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }],
  images: {
    type: [String],
    validate: [
      (arr) => arr.length >= 1 && arr.length <= 4,
      "Product must have 1-4 images",
    ],
  },
  createdAt: { type: Date, default: Date.now },
});

const Product = mongoose.model("Product", ProductSchema);

export default Product;
