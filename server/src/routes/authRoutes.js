import express from 'express';
import { register, login } from '../controllers/authController.js';
import { validate, schemas } from '../middlewares/validator.js';
import { authLimiter } from '../middlewares/rateLimiter.js';

const router = express.Router();

router.post('/register', authLimiter, validate(schemas.register), register);
router.post('/login', authLimiter, validate(schemas.login), login);

export default router;
