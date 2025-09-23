import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: { type: Number, default: 1, min: 1 }, // số lượng sản phẩm
    // có thể mở rộng thêm:
    // variant_id: { type: mongoose.Schema.Types.ObjectId, ref: "ProductVariant" }, // nếu có biến thể
    // price_snapshot: { type: Number }, // lưu lại giá tại thời điểm thêm
  },
  { timestamps: true }
);

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;
