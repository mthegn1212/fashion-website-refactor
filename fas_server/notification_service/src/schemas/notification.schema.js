import Joi from "joi";

export const sendOrderOTPSchema = Joi.object({
  userId: Joi.string().required().messages({
    "string.empty": "User ID is required",
    "any.required": "User ID is required",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Valid email is required",
    "any.required": "Email is required",
  }),
  userName: Joi.string().required().messages({
    "string.empty": "User name is required",
    "any.required": "User name is required",
  }),
  orderTotal: Joi.number().min(0).required().messages({
    "number.min": "Order total must be positive",
    "any.required": "Order total is required",
  }),
});

export const sendForgotPasswordOTPSchema = Joi.object({
  userId: Joi.string().required().messages({
    "string.empty": "User ID is required",
    "any.required": "User ID is required",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Valid email is required",
    "any.required": "Email is required",
  }),
  userName: Joi.string().required().messages({
    "string.empty": "User name is required",
    "any.required": "User name is required",
  }),
});

export const sendOrderConfirmationSchema = Joi.object({
  order: Joi.object({
    _id: Joi.string().required(),
    orderItems: Joi.array().items(
      Joi.object({
        name: Joi.string().required(),
        quantity: Joi.number().required(),
        price: Joi.number().required(),
        image: Joi.string().allow(""),
      })
    ),
    shippingAddress: Joi.object({
      fullName: Joi.string().required(),
      address: Joi.string().required(),
      city: Joi.string(),
      country: Joi.string(),
      phone: Joi.string(),
    }),
    paymentMethod: Joi.string().required(),
    isPaid: Joi.boolean(),
    paidAt: Joi.date().allow(null),
    subtotal: Joi.number().required(),
    shippingFee: Joi.number().required(),
    tax: Joi.number().required(),
    totalPrice: Joi.number().required(),
  }).required(),
  user: Joi.object({
    _id: Joi.string().required(),
    name: Joi.string().required(),
    email: Joi.string().email().required(),
  }).required(),
});

export const verifyOTPSchema = Joi.object({
  userId: Joi.string().required().messages({
    "string.empty": "User ID is required",
    "any.required": "User ID is required",
  }),
  otp: Joi.string().length(6).required().messages({
    "string.length": "OTP must be 6 digits",
    "any.required": "OTP is required",
  }),
  type: Joi.string()
    .valid("order_otp", "forgot_password_otp")
    .required()
    .messages({
      "any.only": "Invalid OTP type",
      "any.required": "OTP type is required",
    }),
});