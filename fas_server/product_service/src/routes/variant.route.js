import express from 'express';
import variantController from '../controllers/variant.controller.js';
import { variantSchema } from '../schemas/validate.schema.js';
import validate from '../middlewares/validate.middleware.js';

const router = express.Router();

router.post('/', validate(variantSchema), variantController.createVariant);
router.get('/:id', variantController.getVariantById);
router.get('/', variantController.getVariants);
router.put('/:id', validate(variantSchema), variantController.updateVariant);
router.delete('/:id', variantController.deleteVariant);

export default router;