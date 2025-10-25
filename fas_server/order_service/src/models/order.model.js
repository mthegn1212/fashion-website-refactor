// models/order.model.js
import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
    image: { type: String },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    variant: { type: mongoose.Schema.Types.ObjectId, ref: "Variant" },
  },
  { _id: false }
);

const ShippingAddressSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    address: { type: String, required: true }, // mapped from Address.detail
    city: { type: String, default: "Unknown" },
    postalCode: { type: String, default: "" }, // không bắt buộc nữa
    country: { type: String, default: "Vietnam" },
    phone: { type: String, default: "" },
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    orderItems: { type: [OrderItemSchema], required: true },
    shippingAddress: { type: ShippingAddressSchema, required: true },
    paymentMethod: { type: String, required: true },
    isPaid: { type: Boolean, default: false },
    paidAt: { type: Date },
    paymentResult: { type: Object },
    subtotal: { type: Number, required: true, default: 0 },
    shippingFee: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    totalPrice: { type: Number, required: true, default: 0 },
    notes: { type: String },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", OrderSchema);
export default Order;

// {
//   _id: ObjectId,
//   userId: ObjectId | null,  // null nếu là khách vãng lai
//   guestInfo: {              // chỉ có nếu userId = null
//     name: String,
//     phone: String,
//     email: String,
//   },
//   shippingAddress: {        // lưu trực tiếp địa chỉ tại thời điểm đặt hàng
//     fullName: String,
//     phone: String,
//     address: String,
//     ward: String,
//     district: String,
//     province: String,
//   },
//   items: [
//     {
//       productId: ObjectId,
//       variantId: ObjectId,
//       name: String,
//       image: String,
//       price: Number,
//       quantity: Number,
//     }
//   ],
//   totalAmount: Number,
//   paymentMethod: {
//     type: String,  // "COD" | "VNPAY" | "MOMO" | ...
//     status: String, // "pending" | "paid" | "failed"
//     transactionId: String | null,
//   },
//   status: {
//     type: String,  // "pending", "confirmed", "delivered", "cancelled"
//     default: "pending",
//   },
//   createdAt: Date,
//   updatedAt: Date
// }
