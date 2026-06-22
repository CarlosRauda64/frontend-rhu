import { useState } from 'react';
import { login } from '../../services/authService';
import Logo from '../../../../assets/Logo_Empresa.png';

const green = '#527E4B';
const greenHover = '#466b3f';

export default function LoginForm({ onLogin }) {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login({ usuario: usuario.trim(), password });
      onLogin();
    } catch (err) {
      setError(err.message || 'No se pudo iniciar sesión.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4"
      style={{ backgroundColor: '#F9FAFB' }}
    >
      <div
        className="w-full max-w-md rounded-xl p-8"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #f3f4f6',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        }}
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <img src={Logo} alt="La Cesta" className="h-14 w-auto" />
          <div>
            <h2
              className="text-xl font-bold"
              style={{ color: green }}
            >
              La Cesta
            </h2>
            <p className="text-xs text-gray-600">Sistema de Planillas</p>
          </div>
        </div>

        <h1
          className="text-2xl font-bold text-center mb-1"
          style={{ color: green }}
        >
          Iniciar Sesión
        </h1>
        <p className="text-sm text-center text-gray-600 mb-6">
          Ingresa tus credenciales para acceder
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="usuario"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Usuario o Correo <span className="text-red-500">*</span>
            </label>
            <input
              id="usuario"
              name="usuario"
              type="text"
              placeholder="admin"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
              className="w-full px-3 py-2 bg-white text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Contraseña <span className="text-red-500">*</span>
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 bg-white text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
          </div>

          {error && (
            <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md p-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !usuario.trim() || !password}
            className="w-full py-2.5 px-4 rounded-md font-medium text-white transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ backgroundColor: green }}
            onMouseEnter={(e) => { if (!loading) e.currentTarget.style.backgroundColor = greenHover; }}
            onMouseLeave={(e) => { if (!loading) e.currentTarget.style.backgroundColor = green; }}
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            Ejemplo: <strong>admin</strong> o <strong>admin@lacesta.com</strong> / <strong>Admin1234!</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
