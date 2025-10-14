import express from 'express';
import {
  getProductos,
  getProducto,
  createProducto,
  updateProducto,
  deleteProducto
} from '../controllers/productosController.js';
import { requireAdmin } from '../middlewares/auth.js';
import { validate, schemas } from '../middlewares/validator.js';

const router = express.Router();

router.get('/', getProductos);
router.get('/:id', getProducto);
router.post('/', requireAdmin, validate(schemas.producto), createProducto);
router.put('/:id', requireAdmin, validate(schemas.producto), updateProducto);
router.delete('/:id', requireAdmin, deleteProducto);

export default router;
