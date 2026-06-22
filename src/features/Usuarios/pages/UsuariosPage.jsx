import { useEffect, useState } from 'react';
import Layout from '../../../components/Layout/Layout.jsx';
import UsuarioForm from '../components/UsuarioForm/UsuarioForm';
import UsuariosTable from '../components/UsuariosTable/UsuariosTable';
import {
  fetchUsuarios,
  createUsuario,
  cambiarEstadoUsuario,
  regenerarApiKey,
} from '../services/usuariosService';

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [regenerandoId, setRegenerandoId] = useState(null);
  const [error, setError] = useState('');
  const [nuevaKey, setNuevaKey] = useState('');
  const [passwordInicial, setPasswordInicial] = useState('');

  const loadUsuarios = async () => {
    try {
      setLoading(true);
      const data = await fetchUsuarios();
      setUsuarios(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsuarios();
  }, []);

  const handleCreate = async (payload) => {
    setCreating(true);
    try {
      const data = await createUsuario(payload);
      setNuevaKey(data.apiKeyPlana);
      setPasswordInicial(data.passwordInicial || payload.password);
      await loadUsuarios();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setCreating(false);
    }
  };

  const handleToggleEstado = async (id, activar) => {
    try {
      await cambiarEstadoUsuario(id, activar);
      await loadUsuarios();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleRegenerarKey = async (id) => {
    setRegenerandoId(id);
    try {
      const data = await regenerarApiKey(id);
      setNuevaKey(data.apiKeyPlana);
      await loadUsuarios();
    } catch (err) {
      setError(err.message);
    } finally {
      setRegenerandoId(null);
    }
  };

  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold">Gestión de Usuarios</h1>
        <p className="text-sm opacity-90 mt-1">
          Crea y administra los usuarios del sistema
        </p>
      </div>

      {(nuevaKey || passwordInicial) && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-sm font-medium text-yellow-800">
            Credenciales generadas. Guárdalas de inmediato, solo se muestran una vez:
          </p>
          {nuevaKey && (
            <>
              <p className="text-xs text-yellow-700 mt-2">API Key:</p>
              <code className="block text-sm bg-white border border-yellow-300 rounded px-3 py-2 break-all text-gray-900">
                {nuevaKey}
              </code>
            </>
          )}
          {passwordInicial && (
            <>
              <p className="text-xs text-yellow-700 mt-2">Contraseña temporal:</p>
              <code className="block text-sm bg-white border border-yellow-300 rounded px-3 py-2 break-all text-gray-900">
                {passwordInicial}
              </code>
            </>
          )}
          <button
            onClick={() => { setNuevaKey(''); setPasswordInicial(''); }}
            className="mt-2 text-xs text-yellow-700 underline"
          >
            Ocultar
          </button>
        </div>
      )}

      {error && (
        <div className="mb-6 bg-red-50 text-red-700 border border-red-200 rounded-md p-4">
          {error}
        </div>
      )}

      <UsuarioForm onSubmit={handleCreate} loading={creating} />

      {loading ? (
        <p className="text-gray-600">Cargando usuarios...</p>
      ) : (
        <UsuariosTable
          usuarios={usuarios}
          onToggleEstado={handleToggleEstado}
          onRegenerarKey={handleRegenerarKey}
          regenerandoId={regenerandoId}
        />
      )}
    </Layout>
  );
}
