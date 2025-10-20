// src/models/order.model.js

import mongoose from "mongoose";

// Sub-schema cho từng sản phẩm trong đơn hàng
const OrderItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true }, // Giá tại thời điểm mua
  image: { type: String },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    required: true,
  },
  variant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Variant",
    required: true,
  },
});

const OrderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    orderItems: [OrderItemSchema],
    // Địa chỉ giao hàng được lưu lại như một "bản ghi nhanh". ***
    // Dữ liệu này được lấy từ Address model của người dùng tại thời điểm đặt hàng.
    shippingAddress: {
      fullName: { type: String, required: true },
      address: { type: String, required: true }, // Tương đương 'detail' trong Address model
      city: { type: String, required: true }, // tùy
      postalCode: { type: String, required: true }, // Tùy
      country: { type: String, required: true }, // Tùy
      phone: { type: String, required: true }, // Số điện thoại liên hệ trong address
    },
    paymentMethod: {
      type: String,
      required: true,
      enum: ["COD", "VNPAY", "MOMO", "STRIPE"],
      default: "COD",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
      index: true,
    },
    subtotal: { type: Number, required: true, default: 0 }, // Tổng trước thuế và phí vận chuyển
    shippingFee: { type: Number, required: true, default: 0 }, // Phí vận chuyển
    tax: { type: Number, required: true, default: 0 }, // Thuế nếu có
    totalPrice: { type: Number, required: true, default: 0 }, // Tổng cộng cuối cùng
    orderStatus: {
      type: String,
      enum: [
        "pending",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
        "returned",
      ],
      default: "pending",
      index: true,
    },
    paidAt: { type: Date }, // Thời gian thanh toán
    deliveredAt: { type: Date }, // Thời gian giao hàng
    notes: { type: String }, // Ghi chú thêm từ khách hàng
  },
  {
    timestamps: true,
  }
);

OrderSchema.index({ createdAt: -1 });

const Order = mongoose.model("Order", OrderSchema);
export default Order;