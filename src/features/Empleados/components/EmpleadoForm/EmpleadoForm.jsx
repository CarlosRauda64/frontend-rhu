import { useForm } from 'react-hook-form';
import {
  DEPARTAMENTOS,
  TIPOS_CONTRATO,
  SECTORES,
  GENEROS,
  AFPS,
  DEPARTAMENTOS_SV,
} from '../../services/empleadosService';
import Button from '../../../../components/Button/Button';

export default function EmpleadoForm({
  defaultValues,
  onSubmit,
  loading,
  modo = 'crear',
  onCancel,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Información Personal */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-lg font-bold text-[#527E4B] mb-4">Información Personal</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre <span className="text-red-500">*</span>
            </label>
            <input
              {...register('nombre', { required: 'El nombre es obligatorio' })}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.nombre && <p className="text-xs text-red-600 mt-1">{errors.nombre.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Apellido <span className="text-red-500">*</span>
            </label>
            <input
              {...register('apellido', { required: 'El apellido es obligatorio' })}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.apellido && <p className="text-xs text-red-600 mt-1">{errors.apellido.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              DUI <span className="text-red-500">*</span>
            </label>
            <input
              {...register('dui', {
                required: 'El DUI es obligatorio',
                pattern: { value: /^\d{8}-\d$/, message: 'Formato: ########-#' },
              })}
              placeholder="00000000-0"
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.dui && <p className="text-xs text-red-600 mt-1">{errors.dui.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">NIT</label>
            <input
              {...register('nit', {
                pattern: { value: /^\d{4}-\d{6}-\d{3}-\d$/, message: 'Formato: 0000-000000-000-0' },
              })}
              placeholder="0000-000000-000-0"
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.nit && <p className="text-xs text-red-600 mt-1">{errors.nit.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Correo Electrónico <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              {...register('correo', {
                required: 'El correo es obligatorio',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Correo inválido' },
              })}
              placeholder="empleado@empresa.com"
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.correo && <p className="text-xs text-red-600 mt-1">{errors.correo.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Teléfono <span className="text-red-500">*</span>
            </label>
            <input
              {...register('telefono', { required: 'El teléfono es obligatorio' })}
              placeholder="0000-0000"
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.telefono && <p className="text-xs text-red-600 mt-1">{errors.telefono.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fecha de Nacimiento <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              {...register('fechaNacimiento', { required: 'La fecha de nacimiento es obligatoria' })}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.fechaNacimiento && <p className="text-xs text-red-600 mt-1">{errors.fechaNacimiento.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Género <span className="text-red-500">*</span>
            </label>
            <select
              {...register('genero', { required: 'El género es obligatorio' })}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            >
              <option value="">Seleccione...</option>
              {GENEROS.map((g) => (
                <option key={g.value} value={g.value}>{g.label}</option>
              ))}
            </select>
            {errors.genero && <p className="text-xs text-red-600 mt-1">{errors.genero.message}</p>}
          </div>
        </div>
      </section>

      {/* Dirección */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-lg font-bold text-[#527E4B] mb-4">Dirección</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Dirección Completa <span className="text-red-500">*</span>
            </label>
            <textarea
              {...register('direccion', { required: 'La dirección es obligatoria' })}
              rows={2}
              placeholder="Calle, colonia, número de casa..."
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.direccion && <p className="text-xs text-red-600 mt-1">{errors.direccion.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Municipio <span className="text-red-500">*</span>
            </label>
            <input
              {...register('municipio', { required: 'El municipio es obligatorio' })}
              placeholder="Ej: San Salvador"
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.municipio && <p className="text-xs text-red-600 mt-1">{errors.municipio.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Departamento <span className="text-red-500">*</span>
            </label>
            <select
              {...register('departamento', { required: 'El departamento es obligatorio' })}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            >
              <option value="">Seleccione...</option>
              {DEPARTAMENTOS_SV.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            {errors.departamento && <p className="text-xs text-red-600 mt-1">{errors.departamento.message}</p>}
          </div>
        </div>
      </section>

      {/* Información Laboral */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-lg font-bold text-[#527E4B] mb-4">Información Laboral</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cargo <span className="text-red-500">*</span>
            </label>
            <input
              {...register('cargo', { required: 'El cargo es obligatorio' })}
              placeholder="Ej: Contador, Vendedor..."
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.cargo && <p className="text-xs text-red-600 mt-1">{errors.cargo.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Departamento Laboral <span className="text-red-500">*</span>
            </label>
            <select
              {...register('departamentoLab', { required: 'El departamento laboral es obligatorio' })}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            >
              <option value="">Seleccione...</option>
              {DEPARTAMENTOS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            {errors.departamentoLab && <p className="text-xs text-red-600 mt-1">{errors.departamentoLab.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fecha de Ingreso <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              {...register('fechaIngreso', { required: 'La fecha de ingreso es obligatoria' })}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.fechaIngreso && <p className="text-xs text-red-600 mt-1">{errors.fechaIngreso.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo de Contrato <span className="text-red-500">*</span>
            </label>
            <select
              {...register('tipoContrato', { required: 'El tipo de contrato es obligatorio' })}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            >
              <option value="">Seleccione...</option>
              {TIPOS_CONTRATO.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
            {errors.tipoContrato && <p className="text-xs text-red-600 mt-1">{errors.tipoContrato.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Salario Base (USD) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              {...register('salarioBase', {
                required: 'El salario base es obligatorio',
                min: { value: 0, message: 'El salario no puede ser negativo' },
              })}
              placeholder="0.00"
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.salarioBase && <p className="text-xs text-red-600 mt-1">{errors.salarioBase.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sector <span className="text-red-500">*</span>
            </label>
            <select
              {...register('sector', { required: 'El sector es obligatorio' })}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            >
              <option value="">Seleccione...</option>
              {SECTORES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
            {errors.sector && <p className="text-xs text-red-600 mt-1">{errors.sector.message}</p>}
          </div>
        </div>
      </section>

      {/* Seguridad Social */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-lg font-bold text-[#527E4B] mb-4">Seguridad Social</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              AFP <span className="text-red-500">*</span>
            </label>
            <select
              {...register('afp', { required: 'La AFP es obligatoria' })}
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            >
              <option value="">Seleccione AFP...</option>
              {AFPS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
            {errors.afp && <p className="text-xs text-red-600 mt-1">{errors.afp.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Número de ISSS <span className="text-red-500">*</span>
            </label>
            <input
              {...register('numIsss', { required: 'El número de ISSS es obligatorio' })}
              placeholder="000000000"
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.numIsss && <p className="text-xs text-red-600 mt-1">{errors.numIsss.message}</p>}
          </div>
        </div>
      </section>

      {/* Contacto de Emergencia */}
      <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-lg font-bold text-[#527E4B] mb-4">Contacto de Emergencia</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre del Contacto <span className="text-red-500">*</span>
            </label>
            <input
              {...register('contactoEmergenciaNombre', { required: 'El contacto de emergencia es obligatorio' })}
              placeholder="Ej: María López"
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.contactoEmergenciaNombre && <p className="text-xs text-red-600 mt-1">{errors.contactoEmergenciaNombre.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Teléfono del Contacto <span className="text-red-500">*</span>
            </label>
            <input
              {...register('contactoEmergenciaTelefono', { required: 'El teléfono del contacto es obligatorio' })}
              placeholder="0000-0000"
              className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-[#527E4B] focus:ring-2 focus:ring-[#527E4B] focus:ring-opacity-50"
            />
            {errors.contactoEmergenciaTelefono && <p className="text-xs text-red-600 mt-1">{errors.contactoEmergenciaTelefono.message}</p>}
          </div>
        </div>
      </section>

      {/* Borrador */}
      {modo === 'crear' && (
        <section className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              {...register('esBorrador')}
              className="h-4 w-4 text-[#527E4B] border-gray-300 rounded focus:ring-[#527E4B]"
            />
            <span className="text-sm text-gray-700">Guardar como borrador</span>
          </label>
        </section>
      )}

      {/* Botones */}
      <div className="flex flex-col sm:flex-row justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? 'Guardando...' : modo === 'crear' ? 'Registrar Empleado' : 'Guardar Cambios'}
        </Button>
      </div>
    </form>
  );
}
