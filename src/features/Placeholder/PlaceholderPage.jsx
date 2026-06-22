import Layout from '../../components/Layout/Layout.jsx';

export default function PlaceholderPage({ title }) {
  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-sm opacity-90 mt-1">Módulo en construcción</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 text-center">
        <p className="text-gray-600">Esta pantalla aún está en desarrollo.</p>
      </div>
    </Layout>
  );
}
