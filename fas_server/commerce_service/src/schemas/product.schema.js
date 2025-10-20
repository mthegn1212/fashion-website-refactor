import Joi from "joi";

const objectId = Joi.string().hex().length(24);

export const productCreateSchema = Joi.object({
  name: Joi.string().trim().min(1).max(200).required(),
  shortDescription: Joi.string().trim().min(1).max(500).required(),
  longDescription: Joi.string().trim().min(1).max(5000).required(),
  brand: objectId.required(),
  category: objectId.required(),
  tags: Joi.array().items(objectId).default([]),
  // image: Joi.string().uri().allow(""),
  isActive: Joi.boolean().default(true),
  isFeatured: Joi.boolean().default(false),
});

export const productUpdateSchema = Joi.object({
  name: Joi.string().trim().min(1).max(200),
  shortDescription: Joi.string().trim().min(1).max(500),
  longDescription: Joi.string().trim().min(1).max(5000),
  brand: objectId,
  category: objectId,
  // tags: Joi.array().items(objectId).default([]),
  images: Joi.string().uri().optional().allow(""),
  isActive: Joi.boolean(),
  isFeatured: Joi.boolean(),
  keepImages: Joi.string().uri().optional(),
});
