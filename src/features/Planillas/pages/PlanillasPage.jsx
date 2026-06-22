import { useEffect, useState } from 'react';
import Layout from '../../../components/Layout/Layout.jsx';
import PlanillaForm from '../components/PlanillaForm/PlanillaForm.jsx';
import PlanillasTable from '../components/PlanillasTable/PlanillasTable.jsx';
import { fetchPlanillas, createPlanilla } from '../services/planillasService.js';

export default function PlanillasPage() {
  const [planillas, setPlanillas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchPlanillas();
      setPlanillas(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (payload) => {
    setCreating(true);
    try {
      await createPlanilla(payload);
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setCreating(false);
    }
  };

  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold">Gestionar Planillas</h1>
        <p className="text-sm opacity-90 mt-1">
          Crea, calcula y administra los períodos de pago
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 text-red-700 border border-red-200 rounded-md p-4">
          {error}
        </div>
      )}

      <PlanillaForm onSubmit={handleCreate} loading={creating} />

      {loading ? (
        <p className="text-gray-600">Cargando planillas...</p>
      ) : (
        <PlanillasTable planillas={planillas} />
      )}
    </Layout>
  );
}
