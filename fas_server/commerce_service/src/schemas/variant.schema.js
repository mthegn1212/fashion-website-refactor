// schemas/variant.schema.js
import Joi from "joi";

export const variantCreateSchema = Joi.object({
  product: Joi.string().hex().length(24).required(),
  size: Joi.string().trim().uppercase().required(),
  color: Joi.string().trim().required(),
  type: Joi.string().trim(),
  price: Joi.number().positive().required(),
  stock: Joi.number().min(0).default(0),
});

export const variantUpdateSchema = Joi.object({
  size: Joi.string().trim().uppercase(),
  color: Joi.string().trim(),
  type: Joi.string().trim(),
  price: Joi.number().positive(),
  stock: Joi.number().min(0),
}).min(1);