import express from 'express';
import reviewController from '../controllers/review.controller.js';
import { reviewSchema } from '../schemas/validate.schema.js';
import validate from '../middlewares/validate.middleware.js';

const router = express.Router();

router.post('/', validate(reviewSchema), reviewController.createReview);
router.get('/product/:productId', reviewController.getReviewsByProduct);
router.put('/:id', validate(reviewSchema), reviewController.updateReview);
router.delete('/:id', reviewController.deleteReview);

export default router;