import mongoose from "mongoose";

const CouponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    description: { type: String },

    // Loại giảm giá: theo phần trăm hoặc số tiền cố định
    discountType: {
      type: String,
      enum: ["percentage", "fixed"],
      required: true,
    },
    discountValue: { type: Number, required: true, min: 0 },

    // Điều kiện áp dụng
    minOrderValue: { type: Number, default: 0 },

    // Giới hạn
    usageLimit: { type: Number, default: 0 }, // 0 = không giới hạn
    usedCount: { type: Number, default: 0 },
    userUsageLimit: { type: Number, default: 1 }, // mỗi user dùng tối đa N lần

    // Thời gian hiệu lực
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },

    // Trạng thái
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Coupon = mongoose.model("Coupon", CouponSchema);
export default Coupon;
