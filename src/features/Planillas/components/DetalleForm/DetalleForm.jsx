import { useState, useEffect } from 'react';
import Button from '../../../../components/Button/Button';
import { fetchEmpleados } from '../../../Empleados/services/empleadosService';

export default function DetalleForm({ planillaId, onSubmit, loading }) {
  const [empleados, setEmpleados] = useState([]);
  const [empleadoId, setEmpleadoId] = useState('');
  const [diasLaborados, setDiasLaborados] = useState(15);
  const [horasExtraDiurnas, setHorasExtraDiurnas] = useState(0);
  const [horasExtraNocturnas, setHorasExtraNocturnas] = useState(0);
  const [comisiones, setComisiones] = useState(0);
  const [bonificaciones, setBonificaciones] = useState(0);
  const [descuentosVoluntarios, setDescuentosVoluntarios] = useState(0);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await onSubmit({
      empleadoId: Number(empleadoId),
      diasLaborados: Number(diasLaborados),
      horasExtraDiurnas: Number(horasExtraDiurnas),
      horasExtraNocturnas: Number(horasExtraNocturnas),
      comisiones: Number(comisiones),
      bonificaciones: Number(bonificaciones),
      descuentosVoluntarios: Number(descuentosVoluntarios),
    });
    if (result) {
      setEmpleadoId('');
      setDiasLaborados(15);
      setHorasExtraDiurnas(0);
      setHorasExtraNocturnas(0);
      setComisiones(0);
      setBonificaciones(0);
      setDescuentosVoluntarios(0);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Agregar / Editar Detalle de Empleado</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div className="md:col-span-2">
          <label htmlFor="empleado" className="block text-sm font-medium text-gray-700 mb-1">
            Empleado <span className="text-red-500">*</span>
          </label>
          <select
            id="empleado"
            value={empleadoId}
            onChange={(e) => setEmpleadoId(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          >
            <option value="">Seleccione un empleado...</option>
            {empleados.map((emp) => (
              <option key={emp.id} value={emp.id}>
                #{String(emp.id).padStart(3, '0')} — {emp.nombre} {emp.apellido} ({emp.cargo})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="diasLaborados" className="block text-sm font-medium text-gray-700 mb-1">
            Días Laborados <span className="text-red-500">*</span>
          </label>
          <input
            id="diasLaborados"
            type="number"
            min="0"
            max="31"
            value={diasLaborados}
            onChange={(e) => setDiasLaborados(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="horasExtraDiurnas" className="block text-sm font-medium text-gray-700 mb-1">
            H.E. Diurnas
          </label>
          <input
            id="horasExtraDiurnas"
            type="number"
            min="0"
            step="0.5"
            value={horasExtraDiurnas}
            onChange={(e) => setHorasExtraDiurnas(e.target.value)}
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="horasExtraNocturnas" className="block text-sm font-medium text-gray-700 mb-1">
            H.E. Nocturnas
          </label>
          <input
            id="horasExtraNocturnas"
            type="number"
            min="0"
            step="0.5"
            value={horasExtraNocturnas}
            onChange={(e) => setHorasExtraNocturnas(e.target.value)}
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="comisiones" className="block text-sm font-medium text-gray-700 mb-1">
            Comisiones ($)
          </label>
          <input
            id="comisiones"
            type="number"
            min="0"
            step="0.01"
            value={comisiones}
            onChange={(e) => setComisiones(e.target.value)}
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="bonificaciones" className="block text-sm font-medium text-gray-700 mb-1">
            Bonificaciones ($)
          </label>
          <input
            id="bonificaciones"
            type="number"
            min="0"
            step="0.01"
            value={bonificaciones}
            onChange={(e) => setBonificaciones(e.target.value)}
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="descuentosVoluntarios" className="block text-sm font-medium text-gray-700 mb-1">
            Descuentos Voluntarios ($)
          </label>
          <input
            id="descuentosVoluntarios"
            type="number"
            min="0"
            step="0.01"
            value={descuentosVoluntarios}
            onChange={(e) => setDescuentosVoluntarios(e.target.value)}
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <Button
            type="submit"
            variant="primary"
            disabled={loading || !empleadoId}
            className="w-full md:w-auto"
          >
            {loading ? 'Guardando...' : 'Guardar Detalle'}
          </Button>
        </div>
      </div>
    </form>
  );
}
