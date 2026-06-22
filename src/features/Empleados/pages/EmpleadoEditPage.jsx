import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import Layout from '../../../components/Layout/Layout.jsx';
import EmpleadoForm from '../components/EmpleadoForm/EmpleadoForm.jsx';
import { fetchEmpleado, updateEmpleado } from '../services/empleadosService.js';

export default function EmpleadoEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [empleado, setEmpleado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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

  const handleSubmit = async (data) => {
    setSaving(true);
    setError('');
    try {
      await updateEmpleado(id, {
        nombre: data.nombre,
        apellido: data.apellido,
        dui: data.dui,
        nit: data.nit || null,
        correo: data.correo,
        telefono: data.telefono,
        fechaNacimiento: data.fechaNacimiento,
        genero: data.genero,
        direccion: data.direccion,
        municipio: data.municipio,
        departamento: data.departamento,
        cargo: data.cargo,
        departamentoLab: data.departamentoLab,
        fechaIngreso: data.fechaIngreso,
        tipoContrato: data.tipoContrato,
        salarioBase: Number(data.salarioBase),
        sector: data.sector,
        afp: data.afp,
        numIsss: data.numIsss,
        contactoEmergenciaNombre: data.contactoEmergenciaNombre,
        contactoEmergenciaTelefono: data.contactoEmergenciaTelefono,
        esBorrador: false,
      });
      navigate('/empleados');
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  if (loading) return <Layout><p className="text-gray-600">Cargando...</p></Layout>;

  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold">Editar Empleado</h1>
        <p className="text-sm opacity-90 mt-1">Modifique la información del colaborador</p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 text-red-700 border border-red-200 rounded-md p-4">
          {error}
        </div>
      )}

      <EmpleadoForm
        defaultValues={empleado}
        onSubmit={handleSubmit}
        loading={saving}
        modo="editar"
        onCancel={() => navigate('/empleados')}
      />
    </Layout>
  );
}
