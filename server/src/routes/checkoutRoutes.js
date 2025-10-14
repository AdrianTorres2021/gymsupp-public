import express from 'express';
import { processCheckout } from '../controllers/checkoutController.js';
import { validate, schemas } from '../middlewares/validator.js';
import { checkoutLimiter } from '../middlewares/rateLimiter.js';

const router = express.Router();

router.post('/', checkoutLimiter, validate(schemas.checkout), processCheckout);

export default router;
