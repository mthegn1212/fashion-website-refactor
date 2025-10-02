import Tag from '../models/tag.model.js';
import ApiResponse from "../utils/apiResponse.js";
import ApiError from '../utils/ApiError.js';

const createTag = async (data) => {
  const tag = await Tag.create(data);
  return new ApiResponse({
    status: 201,
    data: tag,
    message: 'Tag created successfully',
  });
};

const getTags = async () => {
  const tags = await Tag.find();
  return new ApiResponse({
    status: 200,
    data: tags,
    message: 'Tags retrieved successfully',
  });
};

const updateTag = async (id, data) => {
  const tag = await Tag.findByIdAndUpdate(id, data, { new: true });
  if (!tag) throw new ApiError(404, 'Tag not found');

  return new ApiResponse({
    status: 200,
    data: tag,
    message: 'Tag updated successfully',
  });
};

const deleteTag = async (id) => {
  const tag = await Tag.findByIdAndDelete(id);
  if (!tag) throw new ApiError(404, 'Tag not found');

  return new ApiResponse({
    status: 200,
    data: tag,
    message: 'Tag deleted successfully',
  });
};

export default {
  createTag,
  getTags,
  updateTag,
  deleteTag,
};