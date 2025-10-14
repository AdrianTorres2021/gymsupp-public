import { query } from '../db/connection.js';

export const createCarrito = async (req, res, next) => {
  try {
    const { id_usuario } = req.body;

    const existingCarritos = await query(
      'SELECT id_carrito FROM carrito WHERE id_usuario = ? AND estado = ?',
      [id_usuario, 'abierto']
    );

    if (existingCarritos.length > 0) {
      return res.json({
        success: true,
        message: 'Carrito ya existe',
        data: { id_carrito: existingCarritos[0].id_carrito }
      });
    }

    const result = await query(
      'INSERT INTO carrito (id_usuario, estado) VALUES (?, ?)',
      [id_usuario, 'abierto']
    );

    res.status(201).json({
      success: true,
      message: 'Carrito creado exitosamente',
      data: { id_carrito: result.insertId }
    });
  } catch (error) {
    next(error);
  }
};

export const getCarrito = async (req, res, next) => {
  try {
    const { id } = req.params;

    const carritoData = await query(
      'SELECT c.*, u.nombre, u.email FROM carrito c JOIN usuarios u ON c.id_usuario = u.id_usuario WHERE c.id_carrito = ?',
      [id]
    );

    if (carritoData.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Carrito no encontrado'
      });
    }

    const items = await query(
      'SELECT dc.*, p.nombre, p.precio, p.imagen_url FROM detalle_carrito dc JOIN productos p ON dc.id_producto = p.id_producto WHERE dc.id_carrito = ?',
      [id]
    );

    const total = items.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);

    res.json({
      success: true,
      data: {
        carrito: carritoData[0],
        items,
        total
      }
    });
  } catch (error) {
    next(error);
  }
};

export const addItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { id_producto, cantidad } = req.body;

    const productos = await query(
      'SELECT precio, stock FROM productos WHERE id_producto = ?',
      [id_producto]
    );

    if (productos.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Producto no encontrado'
      });
    }

    const producto = productos[0];

    if (producto.stock < cantidad) {
      return res.status(400).json({
        success: false,
        error: 'Stock insuficiente'
      });
    }

    const subtotal = producto.precio * cantidad;

    const existingItems = await query(
      'SELECT id_detalle, cantidad FROM detalle_carrito WHERE id_carrito = ? AND id_producto = ?',
      [id, id_producto]
    );

    if (existingItems.length > 0) {
      const newCantidad = existingItems[0].cantidad + cantidad;
      const newSubtotal = producto.precio * newCantidad;

      await query(
        'UPDATE detalle_carrito SET cantidad = ?, subtotal = ? WHERE id_detalle = ?',
        [newCantidad, newSubtotal, existingItems[0].id_detalle]
      );

      return res.json({
        success: true,
        message: 'Cantidad actualizada',
        data: {
          id_detalle: existingItems[0].id_detalle,
          cantidad: newCantidad,
          subtotal: newSubtotal
        }
      });
    }

    const result = await query(
      'INSERT INTO detalle_carrito (id_carrito, id_producto, cantidad, subtotal) VALUES (?, ?, ?, ?)',
      [id, id_producto, cantidad, subtotal]
    );

    res.status(201).json({
      success: true,
      message: 'Item agregado al carrito',
      data: {
        id_detalle: result.insertId,
        id_producto,
        cantidad,
        subtotal
      }
    });
  } catch (error) {
    next(error);
  }
};

export const updateItem = async (req, res, next) => {
  try {
    const { id, item } = req.params;
    const { cantidad } = req.body;

    const items = await query(
      'SELECT dc.id_producto, p.precio, p.stock FROM detalle_carrito dc JOIN productos p ON dc.id_producto = p.id_producto WHERE dc.id_detalle = ? AND dc.id_carrito = ?',
      [item, id]
    );

    if (items.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Item no encontrado'
      });
    }

    const itemData = items[0];

    if (itemData.stock < cantidad) {
      return res.status(400).json({
        success: false,
        error: 'Stock insuficiente'
      });
    }

    const subtotal = itemData.precio * cantidad;

    await query(
      'UPDATE detalle_carrito SET cantidad = ?, subtotal = ? WHERE id_detalle = ?',
      [cantidad, subtotal, item]
    );

    res.json({
      success: true,
      message: 'Item actualizado',
      data: {
        id_detalle: parseInt(item),
        cantidad,
        subtotal
      }
    });
  } catch (error) {
    next(error);
  }
};

export const deleteItem = async (req, res, next) => {
  try {
    const { id, item } = req.params;

    const result = await query(
      'DELETE FROM detalle_carrito WHERE id_detalle = ? AND id_carrito = ?',
      [item, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        error: 'Item no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Item eliminado del carrito'
    });
  } catch (error) {
    next(error);
  }
};
