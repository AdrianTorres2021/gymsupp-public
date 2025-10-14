# GymSupp - E-commerce de Suplementos

Aplicación web full-stack minimalista para un e-commerce de suplementos deportivos con arquitectura en 3 capas: MariaDB (remota), API REST Node.js + Express, y frontend React + Bootstrap 5.

## 🎯 Características

- Ver productos con búsqueda y paginación
- Carrito de compras con gestión de cantidades
- Sistema de autenticación (registro/login)
- Checkout simulado con múltiples métodos de pago
- Panel de administración para CRUD de productos
- Arquitectura limpia y modular

## 📋 Requisitos

- Node.js 18+
- MariaDB 10.x+ (servidor remoto)
- npm o yarn

## 🗄️ Configuración de Base de Datos

### 1. Crear la Base de Datos

Conéctate a tu servidor MariaDB en `192.168.100.71` y ejecuta el script SQL ubicado en:

```bash
server/src/db/schema.sql
```

Este script creará:
- Tabla `usuarios` (con tipos cliente/admin)
- Tabla `productos`
- Tabla `carrito`
- Tabla `detalle_carrito`
- Tabla `pagos`
- Datos de ejemplo (6 productos y 1 usuario admin)

### 2. Verificar Conexión

Asegúrate de que tu servidor MariaDB en `192.168.100.71:3306`:
- Esté accesible desde tu red
- Tenga el usuario `admin` con contraseña `clave123`
- Tenga la base de datos `proyecto_final` creada

## ⚙️ Instalación

### Backend (Puerto 3000)

```bash
cd server
npm install
```

### Frontend (Puerto 5173)

```bash
cd client
npm install
```

## 🚀 Ejecución

### Iniciar Backend

```bash
cd server
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

Endpoint de prueba: `http://localhost:3000/api/health`

### Iniciar Frontend

```bash
cd client
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🔐 Credenciales de Prueba

### Usuario Admin (crear manualmente con hash bcrypt válido)
- Email: `admin@gymsupp.com`
- Contraseña: `admin123`

### Usuario Cliente
Puedes registrarte desde la interfaz en `/login`

## 📁 Estructura del Proyecto

```
/server
  /src
    /controllers    # Lógica de negocio
    /routes         # Definición de rutas API
    /middlewares    # Validación, errores, auth
    /db             # Conexión y schema SQL
    index.js        # Punto de entrada
  .env              # Variables de entorno
  package.json

/client
  /src
    /pages          # Home, Cart, Login, Admin
    /components     # Navbar, ProductCard
    /context        # AuthContext, CartContext
    /services       # API fetch helpers
    /styles         # CSS personalizado
    App.jsx         # Router principal
    main.jsx        # Punto de entrada
  .env              # Variables de entorno
  package.json
```

## 🔌 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### Productos
- `GET /api/productos?q=&page=&size=` - Listar productos
- `GET /api/productos/:id` - Detalle de producto
- `POST /api/productos` - Crear producto (admin)
- `PUT /api/productos/:id` - Actualizar producto (admin)
- `DELETE /api/productos/:id` - Eliminar producto (admin)

### Carrito
- `POST /api/carrito` - Crear carrito
- `GET /api/carrito/:id` - Obtener carrito
- `POST /api/carrito/:id/items` - Agregar item
- `PUT /api/carrito/:id/items/:item` - Actualizar cantidad
- `DELETE /api/carrito/:id/items/:item` - Eliminar item

### Checkout
- `POST /api/checkout` - Procesar pago

## 🛡️ Seguridad

- Contraseñas hasheadas con bcrypt
- Helmet para headers de seguridad
- CORS configurado para localhost
- Rate limiting en endpoints de auth y checkout
- Validación con Joi

## 🌐 CORS

El backend acepta peticiones desde:
- `http://localhost:5173`
- `http://127.0.0.1:5173`

## 📝 Variables de Entorno

### Server (.env)
```
DB_HOST=192.168.100.71
DB_PORT=3306
DB_USER=admin
DB_PASSWORD=clave123
DB_NAME=proyecto_final
PORT=3000
```

### Client (.env)
```
VITE_API_URL=http://localhost:3000
```

## 🎨 Diseño

- Bootstrap 5 para componentes
- CSS personalizado minimalista
- Tema verde (gym/salud)
- Responsive design
- Sombras y transiciones sutiles

## ⚠️ Notas Importantes

1. **Conexión Remota**: Asegúrate de que tu firewall permita conexiones al puerto 3306 desde tu IP
2. **Hash de Contraseña Admin**: El hash en `schema.sql` es un ejemplo, genera uno real con bcrypt antes de producción
3. **Sin JWT**: Autenticación simplificada para desarrollo
4. **Stock Real**: El checkout reduce el stock de productos en la base de datos
5. **Carrito Persistente**: Se guarda en localStorage del navegador

## 🚧 Desarrollo

### Scripts Backend
- `npm run dev` - Modo desarrollo con nodemon
- `npm start` - Modo producción

### Scripts Frontend
- `npm run dev` - Modo desarrollo con Vite
- `npm run build` - Build para producción
- `npm run preview` - Preview del build

## 🐛 Solución de Problemas

### Error de conexión a MariaDB
- Verifica que el servidor esté accesible: `telnet 192.168.100.71 3306`
- Confirma credenciales en `.env`
- Revisa permisos del usuario en MariaDB: `GRANT ALL PRIVILEGES ON proyecto_final.* TO 'admin'@'%'`

### CORS errors
- Verifica que ambos servidores estén corriendo
- Confirma que la URL del API en el frontend sea correcta

### Carrito no carga
- Verifica que estés logueado
- Limpia localStorage: `localStorage.clear()`
- Revisa la consola del navegador para errores

## 📄 Licencia

Este proyecto es código de ejemplo con propósitos educativos.
