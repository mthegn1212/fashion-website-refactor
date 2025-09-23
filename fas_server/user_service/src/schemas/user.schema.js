import Joi from "joi";

// Update role
export const updateRoleSchema = Joi.object({
  role: Joi.string().valid("customer", "owner", "admin").required(),
});

// Wishlist add/remove
export const wishlistSchema = Joi.object({
  product_id: Joi.string().hex().length(24).required(),
});

// Đăng ký
export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("user", "admin").default("user"),
  shippingAddress: Joi.string().optional(),
});
