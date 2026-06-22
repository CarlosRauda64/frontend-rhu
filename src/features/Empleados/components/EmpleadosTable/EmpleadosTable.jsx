import { Link } from 'react-router';
import Button from '../../../../components/Button/Button';

export default function EmpleadosTable({ empleados, onToggleEstado }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <table className="w-full text-sm text-left">
        <thead className="bg-[#527E4B] text-white text-xs uppercase">
          <tr>
            <th className="px-6 py-3 font-bold">ID</th>
            <th className="px-6 py-3 font-bold">Nombre Completo</th>
            <th className="px-6 py-3 font-bold">Departamento</th>
            <th className="px-6 py-3 font-bold">Puesto</th>
            <th className="px-6 py-3 font-bold">Estado</th>
            <th className="px-6 py-3 font-bold text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {empleados.map((emp) => (
            <tr key={emp.id} className="bg-white hover:bg-gray-50">
              <td className="px-6 py-4 text-gray-500">#{String(emp.id).padStart(3, '0')}</td>
              <td className="px-6 py-4 font-medium text-gray-900">
                {emp.nombre} {emp.apellido}
              </td>
              <td className="px-6 py-4 text-gray-600">{emp.departamentoLab}</td>
              <td className="px-6 py-4 text-gray-600">{emp.cargo}</td>
              <td className="px-6 py-4">
                <span
                  className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    emp.estado === 'ACTIVO'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-600'
                  }`}
                >
                  {emp.estado === 'ACTIVO' ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td className="px-6 py-4 text-right space-x-2">
                <Link
                  to={`/empleados/${emp.id}`}
                  className="inline-flex items-center px-3 py-1 text-xs font-medium text-white bg-[#527E4B] hover:bg-[#466b3f] rounded-full transition-colors"
                >
                  Ver
                </Link>
                <Link
                  to={`/empleados/${emp.id}/editar`}
                  className="inline-flex items-center px-3 py-1 text-xs font-medium text-white bg-[#5A5A5A] hover:bg-[#4a4a4a] rounded-full transition-colors"
                >
                  Editar
                </Link>
                <Button
                  variant={emp.estado === 'ACTIVO' ? 'danger' : 'primary'}
                  size="sm"
                  pill
                  onClick={() => onToggleEstado(emp.id, emp.estado === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO')}
                >
                  {emp.estado === 'ACTIVO' ? 'Inactivar' : 'Activar'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
