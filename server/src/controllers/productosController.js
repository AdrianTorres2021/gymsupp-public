import { query } from '../db/connection.js';

export const getProductos = async (req, res, next) => {
  try {
    const { q = '', page = 1, size = 12 } = req.query;
    const offset = (page - 1) * size;

    let sql = 'SELECT * FROM productos';
    let params = [];

    if (q) {
      sql += ' WHERE nombre LIKE ? OR descripcion LIKE ? OR categoria LIKE ?';
      const searchTerm = `%${q}%`;
      params = [searchTerm, searchTerm, searchTerm];
    }

    sql += ' LIMIT ? OFFSET ?';
    params.push(parseInt(size), parseInt(offset));

    const productos = await query(sql, params);

    let countSql = 'SELECT COUNT(*) as total FROM productos';
    let countParams = [];

    if (q) {
      countSql += ' WHERE nombre LIKE ? OR descripcion LIKE ? OR categoria LIKE ?';
      const searchTerm = `%${q}%`;
      countParams = [searchTerm, searchTerm, searchTerm];
    }

    const [{ total }] = await query(countSql, countParams);

    res.json({
      success: true,
      data: productos,
      pagination: {
        page: parseInt(page),
        size: parseInt(size),
        total,
        pages: Math.ceil(total / size)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getProducto = async (req, res, next) => {
  try {
    const { id } = req.params;

    const productos = await query(
      'SELECT * FROM productos WHERE id_producto = ?',
      [id]
    );

    if (productos.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Producto no encontrado'
      });
    }

    res.json({
      success: true,
      data: productos[0]
    });
  } catch (error) {
    next(error);
  }
};

export const createProducto = async (req, res, next) => {
  try {
    const { nombre, descripcion, precio, stock, categoria, imagen_url } = req.body;

    const result = await query(
      'INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen_url) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, descripcion || null, precio, stock, categoria, imagen_url || null]
    );

    res.status(201).json({
      success: true,
      message: 'Producto creado exitosamente',
      data: {
        id_producto: result.insertId,
        ...req.body
      }
    });
  } catch (error) {
    next(error);
  }
};

export const updateProducto = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock, categoria, imagen_url } = req.body;

    const result = await query(
      'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ?, categoria = ?, imagen_url = ? WHERE id_producto = ?',
      [nombre, descripcion || null, precio, stock, categoria, imagen_url || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        error: 'Producto no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Producto actualizado exitosamente',
      data: {
        id_producto: parseInt(id),
        ...req.body
      }
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProducto = async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await query(
      'DELETE FROM productos WHERE id_producto = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        error: 'Producto no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Producto eliminado exitosamente'
    });
  } catch (error) {
    next(error);
  }
};
