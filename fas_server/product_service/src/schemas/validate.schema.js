import Joi from "joi";

// Product
export const productSchema = Joi.object({
  name: Joi.string().required(),
  shortDescription: Joi.string().required(),
  longDescription: Joi.string().required(),
  brand: Joi.string().required(), // ObjectId dạng string
  categories: Joi.array().items(Joi.string().required()).min(1).required(),
  tags: Joi.array().items(Joi.string()),
  images: Joi.array().items(Joi.string().uri()).min(1).max(5).required(),
});

// Variant
export const variantSchema = Joi.object({
  product: Joi.string().required(),
  size: Joi.string().required(),
  color: Joi.string().required(),
  type: Joi.string().allow(""),
  price: Joi.number().min(0).required(),
  stock: Joi.number().min(0).required(),
  images: Joi.array().items(Joi.string().uri()).min(1).max(5).required(),
});

// Category
export const categorySchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(""),
});

// Tag
export const tagSchema = Joi.object({
  name: Joi.string().required(),
  avt: Joi.string().allow(""),
});

// Brand
export const brandSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(""),
});

// Review
export const reviewSchema = Joi.object({
  product: Joi.string().required(),
  user: Joi.string(), // optional nếu có user
  username: Joi.string().allow(""), // optional nếu không có user
  comment: Joi.string().required(),
  rating: Joi.number().min(1).max(5).required(),
});
