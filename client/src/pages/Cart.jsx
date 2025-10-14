import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { checkoutAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartId, items, total, updateQuantity, removeItem, clearCart, loading } = useCart();
  const [metodoPago, setMetodoPago] = useState('tarjeta');
  const [processingCheckout, setProcessingCheckout] = useState(false);
  const navigate = useNavigate();

  const handleQuantityChange = async (id_detalle, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await updateQuantity(id_detalle, newQuantity);
    } catch (error) {
      alert('Error al actualizar cantidad: ' + error.message);
    }
  };

  const handleRemoveItem = async (id_detalle) => {
    if (!confirm('¿Eliminar este producto del carrito?')) return;
    try {
      await removeItem(id_detalle);
    } catch (error) {
      alert('Error al eliminar producto: ' + error.message);
    }
  };

  const handleCheckout = async () => {
    if (!cartId || items.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    try {
      setProcessingCheckout(true);
      await checkoutAPI.process({
        id_carrito: cartId,
        metodo_pago: metodoPago
      });
      alert('¡Compra realizada exitosamente!');
      clearCart();
      navigate('/');
    } catch (error) {
      alert('Error al procesar el pago: ' + error.message);
    } finally {
      setProcessingCheckout(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="loading">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className="container mt-5">
        <div className="empty-state">
          <h3>Tu carrito está vacío</h3>
          <p>Agrega productos para comenzar tu compra</p>
          <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>
            Ver Productos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Carrito de Compras</h2>

      <div className="row">
        <div className="col-lg-8">
          {items.map((item) => (
            <div key={item.id_detalle} className="cart-item">
              <div className="row align-items-center">
                <div className="col-md-2">
                  <img
                    src={item.imagen_url || 'https://via.placeholder.com/80'}
                    alt={item.nombre}
                    className="img-fluid"
                  />
                </div>
                <div className="col-md-4">
                  <h5>{item.nombre}</h5>
                  <p className="text-muted mb-0">${item.precio} c/u</p>
                </div>
                <div className="col-md-3">
                  <div className="quantity-control">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() =>
                        handleQuantityChange(item.id_detalle, item.cantidad - 1)
                      }
                    >
                      -
                    </button>
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      value={item.cantidad}
                      onChange={(e) =>
                        handleQuantityChange(
                          item.id_detalle,
                          parseInt(e.target.value) || 1
                        )
                      }
                      min="1"
                    />
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() =>
                        handleQuantityChange(item.id_detalle, item.cantidad + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="col-md-2">
                  <strong>${parseFloat(item.subtotal).toFixed(2)}</strong>
                </div>
                <div className="col-md-1">
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleRemoveItem(item.id_detalle)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="col-lg-4">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">Resumen de Compra</h4>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal:</span>
                <strong>${total.toFixed(2)}</strong>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span className="h5">Total:</span>
                <strong className="h5">${total.toFixed(2)}</strong>
              </div>

              <div className="mb-3">
                <label className="form-label">Método de Pago</label>
                <select
                  className="form-select"
                  value={metodoPago}
                  onChange={(e) => setMetodoPago(e.target.value)}
                >
                  <option value="tarjeta">Tarjeta de Crédito/Débito</option>
                  <option value="efectivo">Efectivo</option>
                  <option value="transferencia">Transferencia Bancaria</option>
                </select>
              </div>

              <button
                className="btn btn-primary w-100"
                onClick={handleCheckout}
                disabled={processingCheckout}
              >
                {processingCheckout ? 'Procesando...' : 'Comprar'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
