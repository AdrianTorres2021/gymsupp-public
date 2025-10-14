import { query } from '../db/connection.js';

export const processCheckout = async (req, res, next) => {
  const connection = await (await import('../db/connection.js')).default.getConnection();

  try {
    await connection.beginTransaction();

    const { id_carrito, metodo_pago } = req.body;

    const carritoData = await connection.execute(
      'SELECT id_carrito, estado FROM carrito WHERE id_carrito = ?',
      [id_carrito]
    );

    if (carritoData[0].length === 0) {
      await connection.rollback();
      return res.status(404).json({
        success: false,
        error: 'Carrito no encontrado'
      });
    }

    const carrito = carritoData[0][0];

    if (carrito.estado === 'cerrado') {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        error: 'El carrito ya fue procesado'
      });
    }

    const itemsData = await connection.execute(
      'SELECT dc.id_producto, dc.cantidad, dc.subtotal, p.stock FROM detalle_carrito dc JOIN productos p ON dc.id_producto = p.id_producto WHERE dc.id_carrito = ?',
      [id_carrito]
    );

    const items = itemsData[0];

    if (items.length === 0) {
      await connection.rollback();
      return res.status(400).json({
        success: false,
        error: 'El carrito está vacío'
      });
    }

    for (const item of items) {
      if (item.stock < item.cantidad) {
        await connection.rollback();
        return res.status(400).json({
          success: false,
          error: `Stock insuficiente para producto ID ${item.id_producto}`
        });
      }

      await connection.execute(
        'UPDATE productos SET stock = stock - ? WHERE id_producto = ?',
        [item.cantidad, item.id_producto]
      );
    }

    const monto_total = items.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);

    const pagoResult = await connection.execute(
      'INSERT INTO pagos (id_carrito, metodo_pago, monto_total) VALUES (?, ?, ?)',
      [id_carrito, metodo_pago, monto_total]
    );

    await connection.execute(
      'UPDATE carrito SET estado = ? WHERE id_carrito = ?',
      ['cerrado', id_carrito]
    );

    await connection.commit();

    res.json({
      success: true,
      message: 'Compra procesada exitosamente',
      data: {
        id_pago: pagoResult[0].insertId,
        id_carrito,
        metodo_pago,
        monto_total,
        items_count: items.length
      }
    });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};
