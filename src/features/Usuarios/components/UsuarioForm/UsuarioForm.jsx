import { useState } from 'react';
import Button from '../../../../components/Button/Button';

const ROLES = ['RRHH', 'AUXILIAR', 'GERENCIA'];

export default function UsuarioForm({ onSubmit, loading }) {
  const [nombre, setNombre] = useState('');
  const [username, setUsername] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState('AUXILIAR');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await onSubmit({
      nombre: nombre.trim(),
      username: username.trim(),
      correo: correo.trim(),
      password: password.trim() || undefined,
      rol,
    });
    if (result) {
      setNombre('');
      setUsername('');
      setCorreo('');
      setPassword('');
      setRol('AUXILIAR');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Nuevo Usuario</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-end">
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-1">
            Nombre <span className="text-red-500">*</span>
          </label>
          <input
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
            Usuario <span className="text-red-500">*</span>
          </label>
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="correo" className="block text-sm font-medium text-gray-700 mb-1">
            Correo <span className="text-red-500">*</span>
          </label>
          <input
            id="correo"
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Contraseña temporal
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Dejar en blanco para usar el correo"
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="rol" className="block text-sm font-medium text-gray-700 mb-1">
            Rol <span className="text-red-500">*</span>
          </label>
          <select
            id="rol"
            value={rol}
            onChange={(e) => setRol(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>

        <div>
          <Button
            type="submit"
            variant="primary"
            disabled={loading || !nombre.trim() || !username.trim() || !correo.trim()}
            className="w-full md:w-auto"
          >
            {loading ? 'Creando...' : 'Crear Usuario'}
          </Button>
        </div>
      </div>
    </form>
  );
}
