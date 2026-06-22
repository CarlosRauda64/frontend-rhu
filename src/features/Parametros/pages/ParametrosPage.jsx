import { useEffect, useState } from 'react';
import Layout from '../../../components/Layout/Layout.jsx';
import { fetchParametrosLegales } from '../services/parametrosService.js';

export default function ParametrosPage() {
  const [parametros, setParametros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchParametrosLegales();
        setParametros(data);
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
        <h1 className="text-2xl font-bold">Parámetros Legales</h1>
        <p className="text-sm opacity-90 mt-1">
          Tasas, topes y valores vigentes para el cálculo de planillas
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 text-red-700 border border-red-200 rounded-md p-4">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-gray-600">Cargando parámetros...</p>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#527E4B] text-white text-xs uppercase">
              <tr>
                <th className="px-6 py-3 font-bold">Clave</th>
                <th className="px-6 py-3 font-bold">Valor</th>
                <th className="px-6 py-3 font-bold">Descripción</th>
                <th className="px-6 py-3 font-bold">Vigencia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {parametros.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No hay parámetros configurados.
                  </td>
                </tr>
              ) : (
                parametros.map((param) => (
                  <tr key={param.id} className="bg-white hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900 font-mono text-xs">
                      {param.clave}
                    </td>
                    <td className="px-6 py-4 text-gray-900 font-medium">{param.valor}</td>
                    <td className="px-6 py-4 text-gray-600">{param.descripcion}</td>
                    <td className="px-6 py-4 text-gray-600">{param.vigencia}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  );
}
