import { createContext, useContext, useState, useEffect } from 'react';
import { carritoAPI } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartId, setCartId] = useState(null);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedCart = localStorage.getItem('carrito');
    if (storedCart) {
      const parsed = JSON.parse(storedCart);
      setCartId(parsed.id_carrito);
      loadCart(parsed.id_carrito);
    }
  }, []);

  const loadCart = async (id) => {
    try {
      setLoading(true);
      const response = await carritoAPI.get(id);
      setItems(response.data.items);
      setTotal(response.data.total);
    } catch (error) {
      console.error('Error cargando carrito:', error);
    } finally {
      setLoading(false);
    }
  };

  const initializeCart = async () => {
    if (!user) return;

    try {
      const response = await carritoAPI.create(user.id_usuario);
      const id = response.data.id_carrito;
      setCartId(id);
      localStorage.setItem('carrito', JSON.stringify({ id_carrito: id }));
      return id;
    } catch (error) {
      console.error('Error inicializando carrito:', error);
    }
  };

  const addToCart = async (producto, cantidad = 1) => {
    try {
      let currentCartId = cartId;

      if (!currentCartId) {
        currentCartId = await initializeCart();
      }

      await carritoAPI.addItem(currentCartId, {
        id_producto: producto.id_producto,
        cantidad
      });

      await loadCart(currentCartId);
      return true;
    } catch (error) {
      console.error('Error agregando al carrito:', error);
      throw error;
    }
  };

  const updateQuantity = async (id_detalle, cantidad) => {
    try {
      await carritoAPI.updateItem(cartId, id_detalle, cantidad);
      await loadCart(cartId);
    } catch (error) {
      console.error('Error actualizando cantidad:', error);
      throw error;
    }
  };

  const removeItem = async (id_detalle) => {
    try {
      await carritoAPI.deleteItem(cartId, id_detalle);
      await loadCart(cartId);
    } catch (error) {
      console.error('Error eliminando item:', error);
      throw error;
    }
  };

  const clearCart = () => {
    setCartId(null);
    setItems([]);
    setTotal(0);
    localStorage.removeItem('carrito');
  };

  const itemCount = items.length;

  return (
    <CartContext.Provider
      value={{
        cartId,
        items,
        total,
        itemCount,
        loading,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        loadCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
