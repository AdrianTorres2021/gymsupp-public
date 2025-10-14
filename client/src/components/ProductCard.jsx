import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ producto }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setLoading(true);
      await addToCart(producto, 1);
      alert('Producto agregado al carrito');
    } catch (error) {
      alert('Error al agregar al carrito: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card product-card">
        <img
          src={producto.imagen_url || 'https://via.placeholder.com/300'}
          className="card-img-top"
          alt={producto.nombre}
        />
        <div className="card-body">
          <h5 className="card-title">{producto.nombre}</h5>
          <p className="card-text text-muted small">{producto.categoria}</p>
          <p className="card-text">
            {producto.descripcion?.substring(0, 60)}...
          </p>
          <div className="d-flex justify-content-between align-items-center">
            <span className="product-price">${producto.precio}</span>
            <small className="text-muted">Stock: {producto.stock}</small>
          </div>
          <button
            className="btn btn-primary w-100 mt-2"
            onClick={handleAddToCart}
            disabled={loading || producto.stock === 0}
          >
            {loading ? 'Agregando...' : 'Agregar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
