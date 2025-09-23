import ApiError from "../utils/ApiError.js";

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    // throw new ApiError(400, "Validation Error", error.details[0].message);
    return res.status(400).json(error.details[0]);
  }
  next();
};

export default validate;
