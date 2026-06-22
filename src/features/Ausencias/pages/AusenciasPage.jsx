import { useEffect, useState, useMemo } from 'react';
import Layout from '../../../components/Layout/Layout.jsx';
import AusenciaForm from '../components/AusenciaForm/AusenciaForm.jsx';
import IncapacidadForm from '../components/IncapacidadForm/IncapacidadForm.jsx';
import AusenciasTable from '../components/AusenciasTable/AusenciasTable.jsx';
import IncapacidadesTable from '../components/IncapacidadesTable/IncapacidadesTable.jsx';
import {
  createAusencia,
  fetchAusenciasPorPeriodo,
  deleteAusencia,
  TIPOS_INCAPACIDAD,
} from '../services/ausenciasService.js';
import { fetchEmpleados } from '../../Empleados/services/empleadosService.js';

const TABS = [
  { key: 'ausencias', label: 'Ausencias' },
  { key: 'incapacidades', label: 'Incapacidades' },
];

const TIPOS_INCAPACIDAD_VALUES = TIPOS_INCAPACIDAD.map((t) => t.value);

export default function AusenciasPage() {
  const [activeTab, setActiveTab] = useState('ausencias');
  const [empleados, setEmpleados] = useState([]);
  const [empleadoFiltro, setEmpleadoFiltro] = useState('');
  const [periodo, setPeriodo] = useState('');
  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadEmpleados() {
      try {
        const data = await fetchEmpleados();
        setEmpleados(data);
      } catch (err) {
        console.error('Error cargando empleados:', err);
      }
    }
    loadEmpleados();
  }, []);

  const periodoActual = () => new Date().toISOString().slice(0, 7);

  const loadRegistros = async () => {
    try {
      const mes = periodo || periodoActual();
      let data = await fetchAusenciasPorPeriodo(mes);
      if (empleadoFiltro) {
        data = data.filter((r) => r.empleadoId === Number(empleadoFiltro));
      }
      setRegistros(data);
    } catch (err) {
      console.error('Error cargando ausencias:', err);
      throw new Error(`Ausencias: ${err.message}`);
    }
  };

  const load = async () => {
    setLoading(true);
    setError('');
    const result = await Promise.allSettled([loadRegistros()]);
    if (result[0].status === 'rejected') {
      setError(result[0].reason.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [empleadoFiltro, periodo]);

  const ausencias = useMemo(
    () => registros.filter((r) => !TIPOS_INCAPACIDAD_VALUES.includes(r.tipo)),
    [registros]
  );

  const incapacidades = useMemo(
    () => registros.filter((r) => TIPOS_INCAPACIDAD_VALUES.includes(r.tipo)),
    [registros]
  );

  const handleAusencia = async ({ empleadoId, payload }) => {
    setSaving(true);
    try {
      await createAusencia(empleadoId, payload);
      await loadRegistros();
      return true;
    } catch (err) {
      setError(`Error registrando ausencia: ${err.message}`);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleIncapacidad = async ({ empleadoId, payload }) => {
    setSaving(true);
    try {
      await createAusencia(empleadoId, payload);
      await loadRegistros();
      return true;
    } catch (err) {
      setError(`Error registrando incapacidad: ${err.message}`);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (empleadoId, id) => {
    try {
      await deleteAusencia(empleadoId, id);
      await loadRegistros();
    } catch (err) {
      setError(`Error eliminando registro: ${err.message}`);
    }
  };

  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold">Ausencias e Incapacidades</h1>
        <p className="text-sm opacity-90 mt-1">
          Registra faltas, permisos e incapacidades del personal
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <select
            value={empleadoFiltro}
            onChange={(e) => setEmpleadoFiltro(e.target.value)}
            className="px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          >
            <option value="">Todos los empleados</option>
            {empleados.map((emp) => (
              <option key={emp.id} value={emp.id}>
                #{String(emp.id).padStart(3, '0')} — {emp.nombre} {emp.apellido}
              </option>
            ))}
          </select>

          <input
            type="month"
            value={periodo}
            onChange={(e) => setPeriodo(e.target.value)}
            placeholder="Filtrar por período"
            className="px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 text-red-700 border border-red-200 rounded-md p-4">
          {error}
        </div>
      )}

      <div className="border-b border-gray-200 mb-6">
        <nav className="flex gap-4">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-2 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'border-[#527E4B] text-[#527E4B]'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {loading ? (
        <p className="text-gray-600">Cargando...</p>
      ) : (
        <>
          {activeTab === 'ausencias' && (
            <>
              <AusenciaForm onSubmit={handleAusencia} loading={saving} />
              <AusenciasTable ausencias={ausencias} onDelete={handleDelete} />
            </>
          )}
          {activeTab === 'incapacidades' && (
            <>
              <IncapacidadForm onSubmit={handleIncapacidad} loading={saving} />
              <IncapacidadesTable incapacidades={incapacidades} onDelete={handleDelete} />
            </>
          )}
        </>
      )}
    </Layout>
  );
}
