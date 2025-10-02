import Joi from "joi";

export const reviewCreateSchema = Joi.object({
  product: Joi.string().hex().length(24).required(),
  user: Joi.string().hex().length(24).required(),
  rating: Joi.number().min(1).max(5).required(),
  comment: Joi.string().allow(""),
});

export const reviewUpdateSchema = Joi.object({
  rating: Joi.number().min(1).max(5),
  comment: Joi.string().allow(""),
}).min(1);