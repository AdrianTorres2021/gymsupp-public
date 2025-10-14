export const requireAdmin = (req, res, next) => {
  const userType = req.headers['x-user-type'];

  if (userType !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'Acceso denegado. Se requieren permisos de administrador'
    });
  }

  next();
};
