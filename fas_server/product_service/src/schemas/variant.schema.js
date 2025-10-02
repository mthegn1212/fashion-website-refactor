import Joi from "joi";

export const variantCreateSchema = Joi.object({
  product: Joi.string().hex().length(24).required(),
  name: Joi.string().required(),
  price: Joi.number().positive().required(),
  stock: Joi.number().min(0).default(0),
  attributes: Joi.object().pattern(Joi.string(), Joi.string()).optional(),
});

export const variantUpdateSchema = Joi.object({
  name: Joi.string(),
  price: Joi.number().positive(),
  stock: Joi.number().min(0),
  attributes: Joi.object().pattern(Joi.string(), Joi.string()),
}).min(1);