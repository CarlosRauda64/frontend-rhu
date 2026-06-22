import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router';
import Layout from '../../../components/Layout/Layout.jsx';
import EmpleadosTable from '../components/EmpleadosTable/EmpleadosTable.jsx';
import {
  fetchEmpleados,
  cambiarEstadoEmpleado,
  fetchContadores,
  DEPARTAMENTOS,
} from '../services/empleadosService.js';
import Button from '../../../components/Button/Button.jsx';

export default function EmpleadosListPage() {
  const [empleados, setEmpleados] = useState([]);
  const [contadores, setContadores] = useState({ total: 0, activos: 0, inactivos: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [estado, setEstado] = useState('');
  const [departamento, setDepartamento] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [emps, counts] = await Promise.all([
        fetchEmpleados({ q, estado, departamento }),
        fetchContadores(),
      ]);
      setEmpleados(emps);
      setContadores(counts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [q, estado, departamento]);

  useEffect(() => {
    load();
  }, [load]);

  const handleToggleEstado = async (id, nuevoEstado) => {
    try {
      await cambiarEstadoEmpleado(id, nuevoEstado);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Control de Empleados</h1>
          <p className="text-sm opacity-90 mt-1">Gestiona y consulta la información de tu personal</p>
        </div>
        <Link
          to="/empleados/nuevo"
          className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[#527E4B] bg-white hover:bg-gray-100 rounded-md transition-colors"
        >
          + Agregar Empleado
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          <p className="text-xs font-medium text-gray-500 uppercase">Total Empleados</p>
          <p className="text-2xl font-bold text-gray-800">{contadores.total}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          <p className="text-xs font-medium text-gray-500 uppercase">Activos</p>
          <p className="text-2xl font-bold text-[#527E4B]">{contadores.activos}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          <p className="text-xs font-medium text-gray-500 uppercase">Inactivos</p>
          <p className="text-2xl font-bold text-red-600">{contadores.inactivos}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar por nombre, ID o departamento..."
            className="flex-1 px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          >
            <option value="">Todos los estados</option>
            <option value="ACTIVO">Activo</option>
            <option value="INACTIVO">Inactivo</option>
          </select>
          <select
            value={departamento}
            onChange={(e) => setDepartamento(e.target.value)}
            className="px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          >
            <option value="">Todos los departamentos</option>
            {DEPARTAMENTOS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <Button variant="primary" onClick={load}>
            Buscar
          </Button>
        </div>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 text-red-700 border border-red-200 rounded-md p-4">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-gray-600">Cargando empleados...</p>
      ) : (
        <EmpleadosTable empleados={empleados} onToggleEstado={handleToggleEstado} />
      )}
    </Layout>
  );
}
