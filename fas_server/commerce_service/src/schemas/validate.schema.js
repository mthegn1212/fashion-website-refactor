import Joi from "joi";

// Product Schema
export const productSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(""),
  price: Joi.number().positive().required(),
  brand: Joi.string().hex().length(24).required(), // ObjectId
  categories: Joi.array().items(Joi.string().hex().length(24)),
  tags: Joi.array().items(Joi.string().hex().length(24)),
  inStock: Joi.number().min(0),
  status: Joi.string().valid("active", "inactive").default("active"),
}).min(1);

// Review Schema
export const reviewSchema = Joi.object({
  product: Joi.string().hex().length(24).required(),
  user: Joi.string().hex().length(24).required(),
  rating: Joi.number().min(1).max(5).required(),
  comment: Joi.string().allow(""),
}).min(1);

// Tag Schema
export const tagSchema = Joi.object({
  name: Joi.string().required(),
  slug: Joi.string().required(),
}).min(1);

// Variant Schema
export const variantSchema = Joi.object({
  product: Joi.string().hex().length(24).required(),
  name: Joi.string().required(),
  price: Joi.number().positive().required(),
  stock: Joi.number().min(0).default(0),
  attributes: Joi.object().pattern(Joi.string(), Joi.string()).optional(),
}).min(1);