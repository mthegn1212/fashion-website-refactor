import express from 'express';
import tagController from '../controllers/tag.controller.js';
import { tagSchema } from '../schemas/validate.schema.js';
import validate from '../middlewares/validate.middleware.js';

const router = express.Router();

router.post('/', validate(tagSchema), tagController.createTag);
router.get('/', tagController.getTags);
router.put('/:id', validate(tagSchema), tagController.updateTag);
router.delete('/:id', tagController.deleteTag);

export default router;