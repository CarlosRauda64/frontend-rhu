import Button from '../../../../components/Button/Button.jsx';
import { TIPOS_INCAPACIDAD } from '../../services/ausenciasService.js';

const tipoLabel = Object.fromEntries(TIPOS_INCAPACIDAD.map((t) => [t.value, t.label]));

export default function IncapacidadesTable({ incapacidades, onDelete }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <table className="w-full text-sm text-left">
        <thead className="bg-[#527E4B] text-white text-xs uppercase">
          <tr>
            <th className="px-6 py-3 font-bold">Empleado</th>
            <th className="px-6 py-3 font-bold">Tipo</th>
            <th className="px-6 py-3 font-bold">Días</th>
            <th className="px-6 py-3 font-bold">Inicio</th>
            <th className="px-6 py-3 font-bold">Fin</th>
            <th className="px-6 py-3 font-bold">% Pago</th>
            <th className="px-6 py-3 font-bold">Documento</th>
            <th className="px-6 py-3 font-bold">Observación</th>
            <th className="px-6 py-3 font-bold text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {incapacidades.length === 0 ? (
            <tr>
              <td colSpan={9} className="px-6 py-8 text-center text-gray-500">
                No hay incapacidades registradas.
              </td>
            </tr>
          ) : (
            incapacidades.map((inc) => (
              <tr key={inc.id} className="bg-white hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{inc.nombreEmpleado}</td>
                <td className="px-6 py-4 text-gray-600">{tipoLabel[inc.tipo] || inc.tipo}</td>
                <td className="px-6 py-4 text-gray-600">{inc.dias ?? '—'}</td>
                <td className="px-6 py-4 text-gray-600">{inc.fechaInicio}</td>
                <td className="px-6 py-4 text-gray-600">{inc.fechaFin}</td>
                <td className="px-6 py-4 text-gray-600">
                  {inc.pagoPorcentaje != null ? `${inc.pagoPorcentaje}%` : '—'}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {inc.documentoRespaldoUrl ? (
                    <a
                      href={inc.documentoRespaldoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#527E4B] hover:underline"
                    >
                      Ver
                    </a>
                  ) : (
                    '—'
                  )}
                </td>
                <td className="px-6 py-4 text-gray-600">{inc.observacion || '—'}</td>
                <td className="px-6 py-4 text-right">
                  <Button variant="danger" size="sm" pill onClick={() => onDelete(inc.empleadoId, inc.id)}>
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
