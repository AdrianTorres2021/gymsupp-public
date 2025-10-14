import Joi from 'joi';

export const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Datos de entrada inválidos',
        details: error.details.map(d => d.message)
      });
    }

    next();
  };
};

export const schemas = {
  register: Joi.object({
    nombre: Joi.string().required(),
    email: Joi.string().email().required(),
    contrasena: Joi.string().min(6).required(),
    direccion: Joi.string().optional(),
    telefono: Joi.string().optional()
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    contrasena: Joi.string().required()
  }),

  producto: Joi.object({
    nombre: Joi.string().required(),
    descripcion: Joi.string().optional(),
    precio: Joi.number().positive().required(),
    stock: Joi.number().integer().min(0).required(),
    categoria: Joi.string().required(),
    imagen_url: Joi.string().uri().optional()
  }),

  carritoItem: Joi.object({
    id_producto: Joi.number().integer().required(),
    cantidad: Joi.number().integer().min(1).required()
  }),

  checkout: Joi.object({
    id_carrito: Joi.number().integer().required(),
    metodo_pago: Joi.string().valid('tarjeta', 'efectivo', 'transferencia').required()
  })
};
