import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: '',
    contrasena: ''
  });

  const [registerData, setRegisterData] = useState({
    nombre: '',
    email: '',
    contrasena: '',
    direccion: '',
    telefono: ''
  });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await authAPI.login(loginData);
      login(response.data);
      navigate('/');
    } catch (error) {
      alert('Error al iniciar sesión: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await authAPI.register(registerData);
      alert('Registro exitoso. Ahora puedes iniciar sesión.');
      setIsLogin(true);
      setRegisterData({
        nombre: '',
        email: '',
        contrasena: '',
        direccion: '',
        telefono: ''
      });
    } catch (error) {
      alert('Error al registrarse: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-section">
        <h2>{isLogin ? 'Iniciar Sesión' : 'Registrarse'}</h2>

        {isLogin ? (
          <form onSubmit={handleLoginSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                value={loginData.contrasena}
                onChange={(e) =>
                  setLoginData({ ...loginData, contrasena: e.target.value })
                }
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? 'Cargando...' : 'Ingresar'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit}>
            <div className="mb-3">
              <label className="form-label">Nombre Completo</label>
              <input
                type="text"
                className="form-control"
                value={registerData.nombre}
                onChange={(e) =>
                  setRegisterData({ ...registerData, nombre: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={registerData.email}
                onChange={(e) =>
                  setRegisterData({ ...registerData, email: e.target.value })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                value={registerData.contrasena}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    contrasena: e.target.value
                  })
                }
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Dirección</label>
              <input
                type="text"
                className="form-control"
                value={registerData.direccion}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    direccion: e.target.value
                  })
                }
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Teléfono</label>
              <input
                type="tel"
                className="form-control"
                value={registerData.telefono}
                onChange={(e) =>
                  setRegisterData({ ...registerData, telefono: e.target.value })
                }
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? 'Cargando...' : 'Registrarse'}
            </button>
          </form>
        )}

        <div className="text-center mt-3">
          <button
            className="btn btn-link"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin
              ? '¿No tienes cuenta? Regístrate'
              : '¿Ya tienes cuenta? Inicia sesión'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
