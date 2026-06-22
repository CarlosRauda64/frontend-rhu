import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import Layout from '../../../components/Layout/Layout.jsx';
import { fetchEmpleado, cambiarEstadoEmpleado } from '../services/empleadosService.js';
import Button from '../../../components/Button/Button.jsx';

function Field({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500 uppercase">{label}</p>
      <p className="text-sm font-medium text-gray-900">{value || '—'}</p>
    </div>
  );
}

export default function EmpleadoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [empleado, setEmpleado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchEmpleado(id);
        setEmpleado(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const handleToggleEstado = async () => {
    const nuevoEstado = empleado.estado === 'ACTIVO' ? 'INACTIVO' : 'ACTIVO';
    try {
      await cambiarEstadoEmpleado(id, nuevoEstado);
      const data = await fetchEmpleado(id);
      setEmpleado(data);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <Layout><p className="text-gray-600">Cargando...</p></Layout>;
  if (error) return <Layout><div className="bg-red-50 text-red-700 p-4 rounded-md">{error}</div></Layout>;

  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{empleado.nombre} {empleado.apellido}</h1>
          <p className="text-sm opacity-90 mt-1">{empleado.cargo} · {empleado.departamentoLab}</p>
        </div>
        <div className="flex gap-2">
          <Link
            to={`/empleados/${id}/editar`}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#5A5A5A] hover:bg-[#4a4a4a] rounded-md transition-colors"
          >
            Editar
          </Link>
          <Button
            variant={empleado.estado === 'ACTIVO' ? 'danger' : 'primary'}
            onClick={handleToggleEstado}
          >
            {empleado.estado === 'ACTIVO' ? 'Inactivar' : 'Activar'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-[#527E4B] mb-4">Información Personal</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Nombre" value={`${empleado.nombre} ${empleado.apellido}`} />
              <Field label="DUI" value={empleado.dui} />
              <Field label="NIT" value={empleado.nit} />
              <Field label="Correo" value={empleado.correo} />
              <Field label="Teléfono" value={empleado.telefono} />
              <Field label="Fecha de Nacimiento" value={empleado.fechaNacimiento} />
              <Field label="Género" value={empleado.genero} />
            </div>
          </section>

          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-[#527E4B] mb-4">Dirección</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Dirección" value={empleado.direccion} />
              <Field label="Municipio" value={empleado.municipio} />
              <Field label="Departamento" value={empleado.departamento} />
            </div>
          </section>

          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-[#527E4B] mb-4">Información Laboral</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Cargo" value={empleado.cargo} />
              <Field label="Departamento" value={empleado.departamentoLab} />
              <Field label="Fecha de Ingreso" value={empleado.fechaIngreso} />
              <Field label="Tipo de Contrato" value={empleado.tipoContrato} />
              <Field label="Salario Base" value={`$${Number(empleado.salarioBase).toFixed(2)}`} />
              <Field label="Sector" value={empleado.sector} />
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-[#527E4B] mb-4">Seguridad Social</h3>
            <div className="space-y-3">
              <Field label="AFP" value={empleado.afp} />
              <Field label="Número ISSS" value={empleado.numIsss} />
            </div>
          </section>

          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-[#527E4B] mb-4">Contacto de Emergencia</h3>
            <div className="space-y-3">
              <Field label="Nombre" value={empleado.contactoEmergenciaNombre} />
              <Field label="Teléfono" value={empleado.contactoEmergenciaTelefono} />
            </div>
          </section>

          <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-[#527E4B] mb-4">Estado</h3>
            <span
              className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                empleado.estado === 'ACTIVO'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-600'
              }`}
            >
              {empleado.estado === 'ACTIVO' ? 'Activo' : 'Inactivo'}
            </span>
          </section>
        </div>
      </div>
    </Layout>
  );
}
