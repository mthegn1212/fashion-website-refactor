import ApiError from "../utils/ApiError.js";

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    const message = error.details[0].message;
    throw new ApiError(400, message, "Validation Error");
  }
  next();
};

export default validate;