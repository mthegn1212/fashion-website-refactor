import Joi from "joi";

export const brandCreate = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().allow(""),
});

export const brandUpdate = Joi.object({
  name: Joi.string(),
  description: Joi.string().allow(""),
  image: Joi.object({
    url: Joi.string().uri().required(), // link ảnh từ cloudinary
    public_id: Joi.string().required(), // id duy nhất để xóa/replace
  }).optional(),
}).min(1);

export const updateAvtBrand = Joi.object({
  image: Joi.object({
    url: Joi.string().uri().required(),
    public_id: Joi.string().required(),
  }).optional()
})