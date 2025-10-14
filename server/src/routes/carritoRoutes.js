import express from 'express';
import {
  createCarrito,
  getCarrito,
  addItem,
  updateItem,
  deleteItem
} from '../controllers/carritoController.js';
import { validate, schemas } from '../middlewares/validator.js';

const router = express.Router();

router.post('/', createCarrito);
router.get('/:id', getCarrito);
router.post('/:id/items', validate(schemas.carritoItem), addItem);
router.put('/:id/items/:item', updateItem);
router.delete('/:id/items/:item', deleteItem);

export default router;
