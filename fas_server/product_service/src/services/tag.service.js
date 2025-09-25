import Tag from '../models/tag.model.js';
import ApiResponse from '../utils/Api.response.js';
import ApiError from '../utils/ApiError.js';

const createTag = async (data) => {
  const tag = await Tag.create(data);
  return new ApiResponse(201, tag, 'Tag created');
};

const getTags = async () => {
  const tags = await Tag.find();
  return new ApiResponse(200, tags);
};

const updateTag = async (id, data) => {
  const tag = await Tag.findByIdAndUpdate(id, data, { new: true });
  if (!tag) throw new ApiError(404, 'Tag not found');
  return new ApiResponse(200, tag, 'Tag updated');
};

const deleteTag = async (id) => {
  const tag = await Tag.findByIdAndDelete(id);
  if (!tag) throw new ApiError(404, 'Tag not found');
  return new ApiResponse(200, tag, 'Tag deleted');
};

export default {
  createTag,
  getTags,
  updateTag,
  deleteTag,
}