import { Link } from 'react-router';

const actions = [
  {
    title: 'Control de Empleado',
    description: 'Consulta y gestiona la información de todo el personal activo en el sistema.',
    button: 'Ver Empleados',
    to: '/empleados',
    icon: '👥',
  },
  {
    title: 'Agregar Empleado',
    description: 'Registra un nuevo colaborador con toda su información personal y laboral.',
    button: 'Nuevo Registro',
    to: '/empleados/nuevo',
    icon: '➕',
  },
  {
    title: 'Gestionar Planilla',
    description: 'Calcula y gestiona la planilla de pagos para el período correspondiente.',
    button: 'Ir a Planilla',
    to: '/planillas',
    icon: '💼',
  },
];

export default function QuickActions() {
  return (
    <section>
      <h2 className="text-xl font-bold text-gray-800 mb-4">Acciones Rápidas</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {actions.map((action) => (
          <div
            key={action.title}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col"
          >
            <div className="text-2xl mb-3">{action.icon}</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{action.title}</h3>
            <p className="text-sm text-gray-600 mb-6 flex-1">{action.description}</p>
            <Link
              to={action.to}
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#527E4B] hover:bg-[#466b3f] rounded-md transition-colors"
            >
              {action.button}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
