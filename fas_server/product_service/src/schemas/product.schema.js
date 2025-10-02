import Joi from "joi";

export const productCreateSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(""),
  price: Joi.number().positive().required(),
  brand: Joi.string().hex().length(24).required(),
  categories: Joi.array().items(Joi.string().hex().length(24)),
  tags: Joi.array().items(Joi.string().hex().length(24)),
  inStock: Joi.number().min(0),
  status: Joi.string().valid("active", "inactive").default("active"),
});

export const productUpdateSchema = Joi.object({
  name: Joi.string(),
  description: Joi.string().allow(""),
  price: Joi.number().positive(),
  brand: Joi.string().hex().length(24),
  categories: Joi.array().items(Joi.string().hex().length(24)),
  tags: Joi.array().items(Joi.string().hex().length(24)),
  inStock: Joi.number().min(0),
  status: Joi.string().valid("active", "inactive"),
}).min(1);