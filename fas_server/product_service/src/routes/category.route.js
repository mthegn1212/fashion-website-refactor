import express from 'express';
import categoryController from '../controllers/category.controller.js';
import { categorySchema } from '../schemas/validate.schema.js';
import validate from '../middlewares/validate.middleware.js';

const router = express.Router();

router.post('/', validate(categorySchema), categoryController.createCategory);
router.get('/', categoryController.getCategories);
router.put('/:id', validate(categorySchema), categoryController.updateCategory);
router.delete('/:id', categoryController.deleteCategory);

export default router;