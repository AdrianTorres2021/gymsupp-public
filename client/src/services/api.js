const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const handleResponse = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Error en la petición');
  }

  return data;
};

export const authAPI = {
  register: async (userData) => {
    const response = await fetch(`${API}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return handleResponse(response);
  },

  login: async (credentials) => {
    const response = await fetch(`${API}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return handleResponse(response);
  }
};

export const productosAPI = {
  getAll: async (query = '', page = 1, size = 12) => {
    const response = await fetch(
      `${API}/api/productos?q=${query}&page=${page}&size=${size}`
    );
    return handleResponse(response);
  },

  getById: async (id) => {
    const response = await fetch(`${API}/api/productos/${id}`);
    return handleResponse(response);
  },

  create: async (producto, userType) => {
    const response = await fetch(`${API}/api/productos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-user-type': userType
      },
      body: JSON.stringify(producto)
    });
    return handleResponse(response);
  },

  update: async (id, producto, userType) => {
    const response = await fetch(`${API}/api/productos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-user-type': userType
      },
      body: JSON.stringify(producto)
    });
    return handleResponse(response);
  },

  delete: async (id, userType) => {
    const response = await fetch(`${API}/api/productos/${id}`, {
      method: 'DELETE',
      headers: {
        'x-user-type': userType
      }
    });
    return handleResponse(response);
  }
};

export const carritoAPI = {
  create: async (id_usuario) => {
    const response = await fetch(`${API}/api/carrito`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_usuario })
    });
    return handleResponse(response);
  },

  get: async (id_carrito) => {
    const response = await fetch(`${API}/api/carrito/${id_carrito}`);
    return handleResponse(response);
  },

  addItem: async (id_carrito, item) => {
    const response = await fetch(`${API}/api/carrito/${id_carrito}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item)
    });
    return handleResponse(response);
  },

  updateItem: async (id_carrito, id_detalle, cantidad) => {
    const response = await fetch(
      `${API}/api/carrito/${id_carrito}/items/${id_detalle}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cantidad })
      }
    );
    return handleResponse(response);
  },

  deleteItem: async (id_carrito, id_detalle) => {
    const response = await fetch(
      `${API}/api/carrito/${id_carrito}/items/${id_detalle}`,
      {
        method: 'DELETE'
      }
    );
    return handleResponse(response);
  }
};

export const checkoutAPI = {
  process: async (checkoutData) => {
    const response = await fetch(`${API}/api/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(checkoutData)
    });
    return handleResponse(response);
  }
};
