import { useState, useEffect } from 'react';
import { productosAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadProductos();
  }, []);

  const loadProductos = async (query = '') => {
    try {
      setLoading(true);
      const response = await productosAPI.getAll(query);
      setProductos(response.data);
    } catch (error) {
      console.error('Error cargando productos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadProductos(searchQuery);
  };

  return (
    <>
      <div className="hero-section">
        <div className="container text-center">
          <h1>GymSupp</h1>
          <p className="lead">Los mejores suplementos para tu entrenamiento</p>
        </div>
      </div>

      <div className="container">
        <div className="row mb-4">
          <div className="col-md-6 mx-auto">
            <form onSubmit={handleSearch}>
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar productos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="btn btn-primary" type="submit">
                  Buscar
                </button>
              </div>
            </form>
          </div>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
          </div>
        ) : productos.length === 0 ? (
          <div className="empty-state">
            <p>No se encontraron productos</p>
          </div>
        ) : (
          <div className="row">
            {productos.map((producto) => (
              <ProductCard key={producto.id_producto} producto={producto} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
