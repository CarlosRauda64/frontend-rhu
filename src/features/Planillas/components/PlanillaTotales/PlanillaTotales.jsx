function formatMoney(value) {
  if (value === null || value === undefined) return '—';
  return `$${Number(value).toLocaleString('es-SV', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function Card({ label, value, color = 'gray' }) {
  const colors = {
    gray: 'text-gray-800',
    green: 'text-[#527E4B]',
    red: 'text-red-600',
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
      <p className="text-xs font-medium text-gray-500 uppercase">{label}</p>
      <p className={`text-xl font-bold mt-1 ${colors[color]}`}>{formatMoney(value)}</p>
    </div>
  );
}

export default function PlanillaTotales({ planilla }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      <Card label="Total Salarios Brutos" value={planilla.totalBruto} color="green" />
      <Card label="Total ISSS" value={planilla.totalIsss} color="red" />
      <Card label="Total AFP" value={planilla.totalAfp} color="red" />
      <Card label="Total ISR" value={planilla.totalIsr} color="red" />
      <Card label="Total a Pagar" value={planilla.totalNeto} color="green" />
    </div>
  );
}
