import { useState, useEffect } from 'react';
import Button from '../../../../components/Button/Button.jsx';
import { fetchEmpleados } from '../../../Empleados/services/empleadosService.js';
import { TIPOS_AUSENCIA } from '../../services/ausenciasService.js';

function calcularDias(inicio, fin) {
  if (!inicio || !fin) return '';
  const start = new Date(inicio);
  const end = new Date(fin);
  const diff = Math.max(0, Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1);
  return diff;
}

export default function AusenciaForm({ onSubmit, loading }) {
  const [empleados, setEmpleados] = useState([]);
  const [empleadoId, setEmpleadoId] = useState('');
  const [tipo, setTipo] = useState('FALTA_INJUSTIFICADA');
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const [dias, setDias] = useState('');
  const [horas, setHoras] = useState('');
  const [documentoRespaldoUrl, setDocumentoRespaldoUrl] = useState('');
  const [observacion, setObservacion] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchEmpleados({ estado: 'ACTIVO' });
        setEmpleados(data);
      } catch {
        // ignore
      }
    }
    load();
  }, []);

  useEffect(() => {
    if (tipo !== 'AUSENCIA_POR_HORAS' && fechaInicio && fechaFin) {
      setDias(String(calcularDias(fechaInicio, fechaFin)));
    }
    if (tipo !== 'AUSENCIA_POR_HORAS') {
      setHoras('');
    }
  }, [fechaInicio, fechaFin, tipo]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      tipo,
      fechaInicio,
      fechaFin,
      observacion: observacion || undefined,
    };

    if (tipo === 'AUSENCIA_POR_HORAS') {
      payload.horas = horas ? Number(horas) : undefined;
    } else {
      payload.dias = dias ? Number(dias) : undefined;
    }

    if (documentoRespaldoUrl) {
      payload.documentoRespaldoUrl = documentoRespaldoUrl;
    }

    const result = await onSubmit({
      empleadoId: Number(empleadoId),
      payload,
    });

    if (result) {
      setEmpleadoId('');
      setTipo('FALTA_INJUSTIFICADA');
      setFechaInicio('');
      setFechaFin('');
      setDias('');
      setHoras('');
      setDocumentoRespaldoUrl('');
      setObservacion('');
    }
  };

  const esPorHoras = tipo === 'AUSENCIA_POR_HORAS';

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Registrar Ausencia</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Empleado <span className="text-red-500">*</span>
          </label>
          <select
            value={empleadoId}
            onChange={(e) => setEmpleadoId(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          >
            <option value="">Seleccione un empleado...</option>
            {empleados.map((emp) => (
              <option key={emp.id} value={emp.id}>
                #{String(emp.id).padStart(3, '0')} — {emp.nombre} {emp.apellido}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tipo <span className="text-red-500">*</span>
          </label>
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          >
            {TIPOS_AUSENCIA.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fecha Inicio <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fecha Fin <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        {esPorHoras ? (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Horas <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="0.5"
              step="0.5"
              value={horas}
              onChange={(e) => setHoras(e.target.value)}
              required
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Días</label>
            <input
              type="number"
              min="1"
              value={dias}
              onChange={(e) => setDias(e.target.value)}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
          </div>
        )}

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Documento de respaldo (URL)</label>
          <input
            value={documentoRespaldoUrl}
            onChange={(e) => setDocumentoRespaldoUrl(e.target.value)}
            placeholder="https://..."
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Observación</label>
          <input
            value={observacion}
            onChange={(e) => setObservacion(e.target.value)}
            placeholder="Motivo o detalle"
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <Button
            type="submit"
            variant="primary"
            disabled={loading || !empleadoId || !fechaInicio || !fechaFin || (!esPorHoras && !dias)}
            className="w-full md:w-auto"
          >
            {loading ? 'Guardando...' : 'Registrar Ausencia'}
          </Button>
        </div>
      </div>
    </form>
  );
}
