import { useState } from 'react';
import Button from '../../../../components/Button/Button';
import { TIPOS_PLANILLA } from '../../services/planillasService';

const MES_ENERO = '01';

function esEnero(periodoMes) {
  return periodoMes?.endsWith(`-${MES_ENERO}`);
}

export default function PlanillaForm({ onSubmit, loading }) {
  const [periodoMes, setPeriodoMes] = useState('');
  const [tipo, setTipo] = useState('QUINCENAL');
  const [numeroQuincena, setNumeroQuincena] = useState('1');
  const [error, setError] = useState(null);

  const handlePeriodoChange = (value) => {
    setPeriodoMes(value);
    setError(null);

    // Si cambia el período a un mes distinto de enero y tenía Quincena 25 seleccionada,
    // volvemos automáticamente a Quincenal para evitar confusiones.
    if (tipo === 'QUINCENA_25' && !esEnero(value)) {
      setTipo('QUINCENAL');
    }
  };

  const handleTipoChange = (value) => {
    setTipo(value);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (tipo === 'QUINCENA_25' && !esEnero(periodoMes)) {
      setError('La Quincena 25 solo puede procesarse en el período de enero (AAAA-01).');
      return;
    }

    const result = await onSubmit({
      periodoMes,
      tipo,
      numeroQuincena: Number(numeroQuincena),
    });

    if (result) {
      setPeriodoMes('');
      setTipo('QUINCENAL');
      setNumeroQuincena('1');
    }
  };

  const puedeCrearQuincena25 = !periodoMes || esEnero(periodoMes);

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Nueva Planilla</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label htmlFor="periodoMes" className="block text-sm font-medium text-gray-700 mb-1">
            Período (AAAA-MM) <span className="text-red-500">*</span>
          </label>
          <input
            id="periodoMes"
            type="month"
            value={periodoMes}
            onChange={(e) => handlePeriodoChange(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          />
        </div>

        <div>
          <label htmlFor="tipo" className="block text-sm font-medium text-gray-700 mb-1">
            Tipo <span className="text-red-500">*</span>
          </label>
          <select
            id="tipo"
            value={tipo}
            onChange={(e) => handleTipoChange(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          >
            {TIPOS_PLANILLA.map((t) => (
              <option
                key={t.value}
                value={t.value}
                disabled={t.value === 'QUINCENA_25' && !puedeCrearQuincena25}
              >
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="numeroQuincena" className="block text-sm font-medium text-gray-700 mb-1">
            Número de Quincena <span className="text-red-500">*</span>
          </label>
          <select
            id="numeroQuincena"
            value={numeroQuincena}
            onChange={(e) => setNumeroQuincena(e.target.value)}
            required
            className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
          >
            <option value="1">1ª Quincena (1-15)</option>
            <option value="2">2ª Quincena (16-fin)</option>
          </select>
        </div>

        <div>
          <Button
            type="submit"
            variant="primary"
            disabled={loading || !periodoMes || !numeroQuincena}
            className="w-full md:w-auto"
          >
            {loading ? 'Creando...' : 'Crear Planilla'}
          </Button>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
          {error}
        </div>
      )}

      {tipo === 'QUINCENA_25' && (
        <p className="mt-4 text-sm text-gray-500">
          La Quincena 25 es un beneficio especial que se procesa entre el 15 y el 25 de enero.
          El backend aplica el tope de $1,500, la exención de deducciones y el cálculo proporcional por antigüedad.
        </p>
      )}
    </form>
  );
}
