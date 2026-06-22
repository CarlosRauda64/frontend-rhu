import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import Layout from '../../../components/Layout/Layout.jsx';
import Button from '../../../components/Button/Button.jsx';
import { fetchBoleta } from '../services/planillasService.js';

function Section({ title, children }) {
  return (
    <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-4">
      <h3 className="text-lg font-bold text-[#527E4B] mb-4">{title}</h3>
      {children}
    </section>
  );
}

function Row({ label, value, negative = false, bold = false }) {
  return (
    <div className="flex justify-between py-1">
      <span className={`text-sm ${bold ? 'font-medium text-gray-900' : 'text-gray-600'}`}>{label}</span>
      <span className={`text-sm ${bold ? 'font-bold text-gray-900' : negative ? 'text-red-600' : 'text-gray-900'}`}>
        {value}
      </span>
    </div>
  );
}

function formatMoney(value) {
  if (value === null || value === undefined) return '—';
  const num = Number(value);
  const sign = num < 0 ? '-' : '';
  return `${sign}$${Math.abs(num).toLocaleString('es-SV', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function BoletaPage() {
  const { planillaId, empleadoId } = useParams();
  const navigate = useNavigate();
  const [boleta, setBoleta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchBoleta(planillaId, empleadoId);
        setBoleta(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [planillaId, empleadoId]);

  const handleDescargarPdf = () => {
    const url = `${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api/planillas/${planillaId}/empleados/${empleadoId}/boleta/pdf`;
    const a = document.createElement('a');
    a.href = url;
    a.download = `boleta_${planillaId}_${empleadoId}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  if (loading) return <Layout><p className="text-gray-600">Cargando boleta...</p></Layout>;
  if (error) return <Layout><div className="bg-red-50 text-red-700 p-4 rounded-md">{error}</div></Layout>;

  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Comprobante de Pago</h1>
          <p className="text-sm opacity-90 mt-1">
            {boleta.empresa} · {boleta.periodoMes} · {boleta.tipoPlanilla}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={handleDescargarPdf}>
            Descargar PDF
          </Button>
          <Link
            to={`/planillas/${planillaId}`}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-[#527E4B] bg-white hover:bg-gray-100 rounded-md transition-colors"
          >
            Volver
          </Link>
        </div>
      </div>

      <Section title="Información del Empleado">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-gray-500 uppercase">Nombre</p>
            <p className="text-sm font-medium text-gray-900">{boleta.nombreCompleto}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">DUI</p>
            <p className="text-sm font-medium text-gray-900">{boleta.dui}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Cargo</p>
            <p className="text-sm font-medium text-gray-900">{boleta.cargo}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Departamento</p>
            <p className="text-sm font-medium text-gray-900">{boleta.departamento}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">AFP</p>
            <p className="text-sm font-medium text-gray-900">{boleta.afp}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Días Laborados</p>
            <p className="text-sm font-medium text-gray-900">{boleta.diasLaborados}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Salario Base</p>
            <p className="text-sm font-medium text-gray-900">{formatMoney(boleta.salarioBase)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Salario Proporcional</p>
            <p className="text-sm font-medium text-gray-900">{formatMoney(boleta.salarioProporcional)}</p>
          </div>
        </div>
      </Section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Section title="Ingresos">
          <Row label="Salario Proporcional" value={formatMoney(boleta.salarioProporcional)} />
          <Row label="Horas Extra Diurnas" value={formatMoney(boleta.horasExtraDiurnas)} />
          <Row label="Horas Extra Nocturnas" value={formatMoney(boleta.horasExtraNocturnas)} />
          <Row label="Comisiones" value={formatMoney(boleta.comisiones)} />
          <Row label="Bonificaciones" value={formatMoney(boleta.bonificaciones)} />
          <div className="border-t border-gray-100 mt-2 pt-2">
            <Row label="Total Percepciones" value={formatMoney(boleta.totalPercepciones)} bold />
          </div>
        </Section>

        <Section title="Deducciones del Trabajador">
          <Row label="ISSS" value={formatMoney(-boleta.isss)} negative />
          <Row label="AFP" value={formatMoney(-boleta.afpMonto)} negative />
          <Row label="ISR" value={formatMoney(-boleta.isr)} negative />
          <Row label="Descuentos Voluntarios" value={formatMoney(-boleta.descuentosVoluntarios)} negative />
          <div className="border-t border-gray-100 mt-2 pt-2">
            <Row label="Total Deducciones" value={formatMoney(-boleta.totalDeducciones)} negative bold />
          </div>
        </Section>
      </div>

      <Section title="Resumen">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-xs text-green-700 uppercase">Salario Neto</p>
            <p className="text-2xl font-bold text-[#527E4B]">{formatMoney(boleta.salarioNeto)}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 uppercase">Aporte Patronal ISSS</p>
            <p className="text-lg font-bold text-gray-800">{formatMoney(boleta.aportePatronalIsss)}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-500 uppercase">Aporte Patronal AFP</p>
            <p className="text-lg font-bold text-gray-800">{formatMoney(boleta.aportePatronalAfp)}</p>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
