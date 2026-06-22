import { useState } from 'react';
import { useNavigate } from 'react-router';
import Layout from '../../../components/Layout/Layout.jsx';
import EmpleadoForm from '../components/EmpleadoForm/EmpleadoForm.jsx';
import { createEmpleado } from '../services/empleadosService.js';

export default function EmpleadoCreatePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      await createEmpleado({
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
        esBorrador: Boolean(data.esBorrador),
      });
      navigate('/empleados');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="bg-[#527E4B] rounded-xl p-6 mb-6 text-white">
        <h1 className="text-2xl font-bold">Registro de Nuevo Empleado</h1>
        <p className="text-sm opacity-90 mt-1">
          Complete la información del empleado para su registro en el sistema
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 text-red-700 border border-red-200 rounded-md p-4">
          {error}
        </div>
      )}

      <EmpleadoForm
        onSubmit={handleSubmit}
        loading={loading}
        modo="crear"
        onCancel={() => navigate('/empleados')}
      />
    </Layout>
  );
}
