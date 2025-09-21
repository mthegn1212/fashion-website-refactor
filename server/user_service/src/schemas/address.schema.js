// schemas/address.schema.js
import Joi from "joi";

export const addressSchema = Joi.object({
  street: Joi.string().min(3).max(255).required(),
  city: Joi.string().min(2).max(100).required(),
  state: Joi.string().min(2).max(100).required(),
  zipCode: Joi.string().min(3).max(20).required(),
  country: Joi.string().min(2).max(100).required(),
  isDefault: Joi.boolean().optional()
});

export const updateAddressSchema = Joi.object({
  street: Joi.string().min(3).max(255),
  city: Joi.string().min(2).max(100),
  state: Joi.string().min(2).max(100),
  zipCode: Joi.string().min(3).max(20),
  country: Joi.string().min(2).max(100),
  isDefault: Joi.boolean()
}).min(1);