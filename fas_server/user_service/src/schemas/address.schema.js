// schemas/address.schema.js
import Joi from "joi";

export const addressSchema = Joi.object({
  fullName: Joi.string().min(2).max(100).required(),
  phone: Joi.string()
    .pattern(/^[0-9]{9,15}$/)
    .required(),
  address: Joi.string().min(3).max(255).required(),
  district: Joi.string().min(2).max(100).required(),
  city: Joi.string().min(2).max(100).required(),
  province: Joi.string().min(2).max(100).required(),
  country: Joi.string().min(2).max(100).default("Vietnam"),
  isDefault: Joi.boolean().default(false),
});

export const updateAddressSchema = Joi.object({
  fullName: Joi.string().min(2).max(100).required(),
  phone: Joi.string()
    .pattern(/^[0-9]{9,15}$/)
    .required(),
  address: Joi.string().min(3).max(255).required(),
  district: Joi.string().min(2).max(100).required(),
  city: Joi.string().min(2).max(100).required(),
  province: Joi.string().min(2).max(100).required(),
  country: Joi.string().min(2).max(100).default("Vietnam"),
  isDefault: Joi.boolean(),
}).min(1);
