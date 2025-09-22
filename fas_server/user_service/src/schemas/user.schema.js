import Joi from "joi";

// Update role
export const updateRoleSchema = Joi.object({
  role: Joi.string().valid("customer", "owner", "admin").required(),
});

// Wishlist add/remove
export const wishlistSchema = Joi.object({
  product_id: Joi.string().hex().length(24).required(),
});