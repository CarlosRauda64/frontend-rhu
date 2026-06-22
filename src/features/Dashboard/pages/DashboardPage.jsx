import { useEffect, useState } from 'react';
import Layout from '../../../components/Layout/Layout.jsx';
import DashboardStats from '../components/DashboardStats/DashboardStats';
import QuickActions from '../components/QuickActions/QuickActions';
import { fetchDashboard, fetchEmpleadosContadores } from '../services/dashboardService';

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [contadores, setContadores] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const [dashData, countData] = await Promise.all([
          fetchDashboard(),
          fetchEmpleadosContadores(),
        ]);
        setDashboard(dashData);
        setContadores(countData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold">Sistema de Gestión de Planillas</h1>
        <p className="text-sm opacity-90 mt-1">
          Administra tu personal de forma eficiente y profesional
        </p>
      </div>

      {loading ? (
        <p className="text-gray-600">Cargando...</p>
      ) : error ? (
        <div className="bg-red-50 text-red-700 border border-red-200 rounded-md p-4">
          {error}
        </div>
      ) : (
        <>
          <DashboardStats dashboard={dashboard} contadores={contadores} />
          <QuickActions />
        </>
      )}
    </Layout>
  );
}
