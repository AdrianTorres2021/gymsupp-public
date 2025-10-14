import bcrypt from 'bcrypt';
import { query } from '../db/connection.js';

export const register = async (req, res, next) => {
  try {
    const { nombre, email, contrasena, direccion, telefono } = req.body;

    const existingUser = await query(
      'SELECT id_usuario FROM usuarios WHERE email = ?',
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({
        success: false,
        error: 'El email ya está registrado'
      });
    }

    const hashedPassword = await bcrypt.hash(contrasena, 10);

    const result = await query(
      'INSERT INTO usuarios (nombre, email, contrasena, direccion, telefono, tipo) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, email, hashedPassword, direccion || null, telefono || null, 'cliente']
    );

    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: {
        id_usuario: result.insertId,
        nombre,
        email,
        tipo: 'cliente'
      }
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, contrasena } = req.body;

    const users = await query(
      'SELECT id_usuario, nombre, email, contrasena, tipo, direccion, telefono FROM usuarios WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas'
      });
    }

    const user = users[0];
    const isValidPassword = await bcrypt.compare(contrasena, user.contrasena);

    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas'
      });
    }

    const { contrasena: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      message: 'Login exitoso',
      data: userWithoutPassword
    });
  } catch (error) {
    next(error);
  }
};
