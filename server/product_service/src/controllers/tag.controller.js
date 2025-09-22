// controllers/tag.controller.js
import * as tagService from "../services/tag.service.js";

const tagController = {
  createTag: async (req, res, next) => {
    try {
      const response = await tagService.createTag(req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  getTags: async (req, res, next) => {
    try {
      const response = await tagService.getTags();
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  updateTag: async (req, res, next) => {
    try {
      const response = await tagService.updateTag(req.params.id, req.body);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  },

  deleteTag: async (req, res, next) => {
    try {
      const response = await tagService.deleteTag(req.params.id);
      res.status(response.statusCode).json(response);
    } catch (err) {
      next(err);
    }
  }
};

export default tagController;