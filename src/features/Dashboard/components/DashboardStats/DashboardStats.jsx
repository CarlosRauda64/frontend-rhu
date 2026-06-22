function StatCard({ label, value, subtext, color = 'green' }) {
  const valueColor = color === 'green' ? 'text-[#527E4B]' : 'text-gray-800';

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
      <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{label}</p>
      <p className={`text-3xl font-bold mt-2 ${valueColor}`}>{value}</p>
      {subtext && <p className="text-xs text-gray-500 mt-1">{subtext}</p>}
    </div>
  );
}

function formatMoney(value) {
  if (value === null || value === undefined) return '—';
  return `$${Number(value).toLocaleString('es-SV', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function DashboardStats({ dashboard, contadores }) {
  const empleadosActivos = contadores?.activos ?? dashboard?.totalEmpleadosActivos ?? 0;
  const empleadosInactivos = contadores?.inactivos ?? 0;

  return (
    <section className="mb-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Resumen General</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Empleados Activos"
          value={empleadosActivos}
          subtext={`${empleadosInactivos} inactivos`}
          color="green"
        />
        <StatCard
          label="Total Bruto Último Período"
          value={formatMoney(dashboard?.totalBrutoUltimoPeriodo)}
          subtext={dashboard?.ultimoPeriodo || 'Sin período procesado'}
        />
        <StatCard
          label="Total Neto Último Período"
          value={formatMoney(dashboard?.totalNetoUltimoPeriodo)}
        />
        <StatCard
          label="Total Deducciones"
          value={formatMoney(dashboard?.totalDeduccionesUltimoPeriodo)}
        />
      </div>
    </section>
  );
}
