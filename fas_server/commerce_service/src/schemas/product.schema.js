import Joi from 'joi';

export const productCreateSchema = Joi.object({
  name: Joi.string().trim().min(1).max(200).required(),
  shortDescription: Joi.string().trim().min(1).max(500).required(),
  longDescription: Joi.string().trim().min(1).max(5000).required(),
  brand: Joi.string().hex().length(24).required(),
  categories: Joi.alternatives().try(
    Joi.string().hex().length(24),
    Joi.array().items(Joi.string().hex().length(24))
  ).required(),
  tags: Joi.alternatives().try(
    Joi.string().hex().length(24),
    Joi.array().items(Joi.string().hex().length(24))
  ).default([]),
  // SỬA: metaTitle và metaDescription không bắt buộc
  metaTitle: Joi.string().trim().max(200).optional().allow(''),
  metaDescription: Joi.string().trim().max(500).optional().allow(''),
  isFeatured: Joi.boolean().default(false)
  // BỎ: images validation vì không bắt buộc
});

export const productUpdateSchema = Joi.object({
  name: Joi.string().trim().min(1).max(200),
  shortDescription: Joi.string().trim().min(1).max(500),
  longDescription: Joi.string().trim().min(1).max(5000),
  brand: Joi.string().hex().length(24),
  categories: Joi.alternatives().try(
    Joi.string().hex().length(24),
    Joi.array().items(Joi.string().hex().length(24))
  ),
  tags: Joi.alternatives().try(
    Joi.string().hex().length(24),
    Joi.array().items(Joi.string().hex().length(24))
  ),
  metaTitle: Joi.string().trim().max(200).optional().allow(''),
  metaDescription: Joi.string().trim().max(500).optional().allow(''),
  isFeatured: Joi.boolean()
});