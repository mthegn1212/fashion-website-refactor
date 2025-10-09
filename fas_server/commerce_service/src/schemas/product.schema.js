import Joi from "joi";

export const productCreateSchema = Joi.object({
  name: Joi.string().trim().max(200).required(),
  shortDescription: Joi.string().trim().max(500).required(),
  longDescription: Joi.string().trim().max(5000).required(),
  brand: Joi.string().hex().length(24).required(),
  categories: Joi.alternatives().try(
    Joi.array().items(Joi.string().hex().length(24)).min(1),
    Joi.string().hex().length(24)
  ).required(),
  tags: Joi.alternatives().try(
    Joi.array().items(Joi.string().hex().length(24)),
    Joi.string().hex().length(24)
  ),
  isFeatured: Joi.alternatives().try(
    Joi.boolean(),
    Joi.string().valid('true', 'false')
  ).default(false),
  metaTitle: Joi.string().trim().max(200),
  metaDescription: Joi.string().trim().max(500),
}).custom((value, helpers) => {
  // Convert single category to array
  if (value.categories && typeof value.categories === 'string') {
    value.categories = [value.categories];
  }
  // Convert single tag to array
  if (value.tags && typeof value.tags === 'string') {
    value.tags = [value.tags];
  }
  // Convert string boolean to actual boolean
  if (value.isFeatured === 'true') value.isFeatured = true;
  if (value.isFeatured === 'false') value.isFeatured = false;
  
  return value;
});

export const productUpdateSchema = Joi.object({
  name: Joi.string().trim().max(200),
  shortDescription: Joi.string().trim().max(500),
  longDescription: Joi.string().trim().max(5000),
  brand: Joi.string().hex().length(24),
  categories: Joi.alternatives().try(
    Joi.array().items(Joi.string().hex().length(24)),
    Joi.string().hex().length(24)
  ),
  tags: Joi.alternatives().try(
    Joi.array().items(Joi.string().hex().length(24)),
    Joi.string().hex().length(24)
  ),
  images: Joi.array().items(Joi.string().uri()).min(1).max(4),
  isFeatured: Joi.boolean(),
  metaTitle: Joi.string().trim().max(200),
  metaDescription: Joi.string().trim().max(500),
}).min(1).custom((value, helpers) => {
  if (value.categories && typeof value.categories === 'string') {
    value.categories = [value.categories];
  }
  if (value.tags && typeof value.tags === 'string') {
    value.tags = [value.tags];
  }
  return value;
});