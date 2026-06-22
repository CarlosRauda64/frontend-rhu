import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import Layout from '../../../components/Layout/Layout.jsx';
import PlanillaTotales from '../components/PlanillaTotales/PlanillaTotales.jsx';
import DetalleForm from '../components/DetalleForm/DetalleForm.jsx';
import Button from '../../../components/Button/Button.jsx';
import {
  fetchPlanilla,
  calcularPlanilla,
  aprobarPlanilla,
  exportarPlanillaPdf,
  capturarDetalle,
  nombreEstadoPlanilla,
  colorEstadoPlanilla,
} from '../services/planillasService.js';

function formatMoney(value) {
  if (value === null || value === undefined) return '—';
  return `$${Number(value).toLocaleString('es-SV', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function PlanillaDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [planilla, setPlanilla] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [savingDetalle, setSavingDetalle] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchPlanilla(id);
      setPlanilla(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const handleCalcular = async () => {
    setProcessing(true);
    try {
      await calcularPlanilla(id);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  const handleAprobar = async () => {
    setProcessing(true);
    try {
      await aprobarPlanilla(id);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  const handleExportar = async () => {
    try {
      await exportarPlanillaPdf(id);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDetalle = async (payload) => {
    setSavingDetalle(true);
    try {
      await capturarDetalle(id, payload);
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSavingDetalle(false);
    }
  };

  if (loading) return <Layout><p className="text-gray-600">Cargando...</p></Layout>;
  if (error && !planilla) return <Layout><div className="bg-red-50 text-red-700 p-4 rounded-md">{error}</div></Layout>;

  const detalles = planilla.detalles || [];

  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Planilla {planilla.periodoMes}</h1>
          <p className="text-sm opacity-90 mt-1">
            {planilla.tipo === 'QUINCENA_25' ? 'Quincena 25' : 'Quincenal'}
            {planilla.numeroQuincena && ` · ${planilla.numeroQuincena}ª Quincena`}
            <span className={`ml-2 inline-flex px-2 py-0.5 rounded text-xs font-medium ${colorEstadoPlanilla(planilla.estado)}`}>
              {nombreEstadoPlanilla(planilla.estado)}
            </span>
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {planilla.estado !== 'APROBADA' && (
            <>
              <Button variant="primary" onClick={handleCalcular} disabled={processing || detalles.length === 0}>
                {processing ? 'Procesando...' : 'Calcular Planilla'}
              </Button>
              <Button variant="secondary" onClick={handleAprobar} disabled={processing || planilla.estado !== 'CALCULADA'}>
                Aprobar
              </Button>
            </>
          )}
          <Button variant="outline" onClick={handleExportar} disabled={processing}>
            Exportar PDF
          </Button>
        </div>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 text-red-700 border border-red-200 rounded-md p-4">
          {error}
        </div>
      )}

      <PlanillaTotales planilla={planilla} />

      {planilla.estado !== 'APROBADA' && (
        <DetalleForm planillaId={id} onSubmit={handleDetalle} loading={savingDetalle} />
      )}

      <section className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <h3 className="text-lg font-bold text-gray-900 p-6 border-b border-gray-100">Detalle por Empleado</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#527E4B] text-white text-xs uppercase">
              <tr>
                <th className="px-4 py-3 font-bold">Empleado</th>
                <th className="px-4 py-3 font-bold text-right">Salario Base</th>
                <th className="px-4 py-3 font-bold text-right">H.E.</th>
                <th className="px-4 py-3 font-bold text-right">Comisiones</th>
                <th className="px-4 py-3 font-bold text-right">Bruto</th>
                <th className="px-4 py-3 font-bold text-right">ISSS</th>
                <th className="px-4 py-3 font-bold text-right">AFP</th>
                <th className="px-4 py-3 font-bold text-right">ISR</th>
                <th className="px-4 py-3 font-bold text-right">Neto</th>
                <th className="px-4 py-3 font-bold text-center">Boleta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {detalles.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-8 text-center text-gray-500">
                    No hay detalles capturados. Agrega empleados usando el formulario de arriba.
                  </td>
                </tr>
              ) : (
                detalles.map((detalle) => (
                  <tr key={detalle.empleadoId || detalle.id} className="bg-white hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {detalle.nombreEmpleado || `Empleado #${detalle.empleadoId}`}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-600">{formatMoney(detalle.salarioBase)}</td>
                    <td className="px-4 py-3 text-right text-gray-600">
                      {detalle.horasExtraDiurnas || 0} / {detalle.horasExtraNocturnas || 0}
                    </td>
                    <td className="px-4 py-3 text-right text-gray-600">{formatMoney(detalle.comisiones)}</td>
                    <td className="px-4 py-3 text-right text-gray-900">{formatMoney(detalle.salarioBruto)}</td>
                    <td className="px-4 py-3 text-right text-red-600">{formatMoney(detalle.isss)}</td>
                    <td className="px-4 py-3 text-right text-red-600">{formatMoney(detalle.afpMonto)}</td>
                    <td className="px-4 py-3 text-right text-red-600">{formatMoney(detalle.isr)}</td>
                    <td className="px-4 py-3 text-right font-medium text-gray-900">{formatMoney(detalle.salarioNeto)}</td>
                    <td className="px-4 py-3 text-center">
                      <Link
                        to={`/planillas/${id}/empleados/${detalle.empleadoId}/boleta`}
                        className="inline-flex items-center px-3 py-1 text-xs font-medium text-[#527E4B] bg-green-50 hover:bg-green-100 rounded-full transition-colors"
                      >
                        Ver
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  );
}
