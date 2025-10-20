import Joi from "joi";

export const variantCreateSchema = Joi.object({
  product: Joi.string().hex().length(24).required(),
  size: Joi.string().trim().max(5).required(),
  color: Joi.string().trim().max(50).required(),
  price: Joi.number().min(0).required(),
  cost: Joi.number().min(0).required(),
  stock: Joi.number().integer().min(0).default(0),
  sku: Joi.string().trim().max(100).optional(), // SKU is optional
  images: Joi.array().items(Joi.string().uri()).optional(),
});

export const variantUpdateSchema = Joi.object({
  product: Joi.string().hex().length(24),
  size: Joi.string().trim().max(5),
  color: Joi.string().trim().max(50),
  price: Joi.number().min(0),
  cost: Joi.number().min(0),
  stock: Joi.number().integer().min(0),
  sku: Joi.string().trim().max(100), // SKU is optional
  images: Joi.array().items(Joi.string().uri()),
  keepImages: Joi.string().uri().optional(),
});

export const stockUpdateSchema = Joi.object({
  quantity: Joi.number().integer().required(),
});

export const bulkStockUpdateSchema = Joi.object({
  updates: Joi.array()
    .items(
      Joi.object({
        variantId: Joi.string().hex().length(24).required(),
        quantity: Joi.number().integer().required(),
      })
    )
    .min(1)
    .required(),
});
