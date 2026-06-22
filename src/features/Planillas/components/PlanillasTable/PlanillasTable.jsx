import { Link } from 'react-router';
import { nombreEstadoPlanilla, colorEstadoPlanilla } from '../../services/planillasService';

function formatMoney(value) {
  if (value === null || value === undefined) return '—';
  return `$${Number(value).toLocaleString('es-SV', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function PlanillasTable({ planillas }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <table className="w-full text-sm text-left">
        <thead className="bg-[#527E4B] text-white text-xs uppercase">
          <tr>
            <th className="px-6 py-3 font-bold">Período</th>
            <th className="px-6 py-3 font-bold">Tipo</th>
            <th className="px-6 py-3 font-bold">Quincena</th>
            <th className="px-6 py-3 font-bold">Estado</th>
            <th className="px-6 py-3 font-bold text-right">Total Neto</th>
            <th className="px-6 py-3 font-bold text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {planillas.map((planilla) => (
            <tr key={planilla.id} className="bg-white hover:bg-gray-50">
              <td className="px-6 py-4 font-medium text-gray-900">{planilla.periodoMes}</td>
              <td className="px-6 py-4 text-gray-600">
                {planilla.tipo === 'QUINCENA_25' ? 'Quincena 25' : 'Quincenal'}
              </td>
              <td className="px-6 py-4 text-gray-600">
                {planilla.numeroQuincena ? `${planilla.numeroQuincena}ª` : '—'}
              </td>
              <td className="px-6 py-4">
                <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${colorEstadoPlanilla(planilla.estado)}`}>
                  {nombreEstadoPlanilla(planilla.estado)}
                </span>
              </td>
              <td className="px-6 py-4 text-right text-gray-900">{formatMoney(planilla.totalNeto)}</td>
              <td className="px-6 py-4 text-right">
                <Link
                  to={`/planillas/${planilla.id}`}
                  className="inline-flex items-center px-3 py-1 text-xs font-medium text-white bg-[#527E4B] hover:bg-[#466b3f] rounded-full transition-colors"
                >
                  Gestionar
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
