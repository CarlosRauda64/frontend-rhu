import Button from '../../../../components/Button/Button.jsx';
import { TIPOS_AUSENCIA } from '../../services/ausenciasService.js';

const tipoLabel = Object.fromEntries(TIPOS_AUSENCIA.map((t) => [t.value, t.label]));

export default function AusenciasTable({ ausencias, onDelete }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <table className="w-full text-sm text-left">
        <thead className="bg-[#527E4B] text-white text-xs uppercase">
          <tr>
            <th className="px-6 py-3 font-bold">Empleado</th>
            <th className="px-6 py-3 font-bold">Tipo</th>
            <th className="px-6 py-3 font-bold">Inicio</th>
            <th className="px-6 py-3 font-bold">Fin</th>
            <th className="px-6 py-3 font-bold">Días / Horas</th>
            <th className="px-6 py-3 font-bold">Documento</th>
            <th className="px-6 py-3 font-bold">Observación</th>
            <th className="px-6 py-3 font-bold text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {ausencias.length === 0 ? (
            <tr>
              <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                No hay ausencias registradas.
              </td>
            </tr>
          ) : (
            ausencias.map((a) => (
              <tr key={a.id} className="bg-white hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{a.nombreEmpleado}</td>
                <td className="px-6 py-4 text-gray-600">{tipoLabel[a.tipo] || a.tipo}</td>
                <td className="px-6 py-4 text-gray-600">{a.fechaInicio}</td>
                <td className="px-6 py-4 text-gray-600">{a.fechaFin}</td>
                <td className="px-6 py-4 text-gray-600">
                  {a.tipo === 'AUSENCIA_POR_HORAS'
                    ? `${a.horas ?? '—'} h`
                    : `${a.dias ?? '—'} d`}
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {a.documentoRespaldoUrl ? (
                    <a
                      href={a.documentoRespaldoUrl}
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
                <td className="px-6 py-4 text-gray-600">{a.observacion || '—'}</td>
                <td className="px-6 py-4 text-right">
                  <Button variant="danger" size="sm" pill onClick={() => onDelete(a.empleadoId, a.id)}>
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
