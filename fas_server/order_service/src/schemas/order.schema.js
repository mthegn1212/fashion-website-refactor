// src/schemas/order.schema.js
import Joi from "joi";

const orderItemSchema = Joi.object({
  variantId: Joi.string().hex().length(24).required().messages({
    "string.base": `"variantId" should be a type of 'text'`,
    "string.empty": `"variantId" cannot be an empty field`,
    "string.hex": `"variantId" must be a valid MongoDB ObjectId`,
    "any.required": `"variantId" is a required field`,
  }),
  quantity: Joi.number().integer().min(1).required().messages({
    "number.base": `"quantity" should be a type of 'number'`,
    "number.min": `"quantity" must be at least 1`,
    "any.required": `"quantity" is a required field`,
  }),
});

export const createOrderSchema = Joi.object({
  orderItems: Joi.array().items(orderItemSchema).min(1).required().messages({
    "array.base": `"orderItems" should be an array`,
    "array.min": `"orderItems" cannot be an empty array`,
    "any.required": `"orderItems" is a required field`,
  }),
  addressId: Joi.string().hex().length(24).required().messages({
    "string.base": `"addressId" should be a type of 'text'`,
    "string.empty": `"addressId" cannot be an empty field`,
    "string.hex": `"addressId" must be a valid MongoDB ObjectId`,
    "any.required": `"addressId" is a required field`,
  }),
  paymentMethod: Joi.string()
    .valid("COD", "VNPAY", "MOMO", "STRIPE")
    .required(),
  shippingFee: Joi.number().min(0).default(0),
  tax: Joi.number().min(0).default(0),
  notes: Joi.string().allow("").optional(),
});