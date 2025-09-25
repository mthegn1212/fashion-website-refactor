import express from 'express';
import brandController from '../controllers/brand.controller.js';
import { brandSchema } from '../schemas/validate.schema.js';
import validate from '../middlewares/validate.middleware.js';

const router = express.Router();

router.post('/', validate(brandSchema), brandController.createBrand);
router.get('/', brandController.getBrands);
router.put('/:id', validate(brandSchema), brandController.updateBrand);
router.delete('/:id', brandController.deleteBrand);
router.patch("/:id/avatar", brandController.updateAvtBrand);

export default router;