import Joi from "joi";

export const cartAddSchema = Joi.object({
  product_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().integer().min(1).default(1),
  total: Joi.number().integer().min(1).default(0),
});

export const cartUpdateSchema = Joi.object({
  product_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().integer().min(1).required(),
});
