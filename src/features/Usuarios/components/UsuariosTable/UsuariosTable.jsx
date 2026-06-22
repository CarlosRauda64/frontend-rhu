import Button from '../../../../components/Button/Button';

export default function UsuariosTable({ usuarios, onToggleEstado, onRegenerarKey, regenerandoId }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <table className="w-full text-sm text-left">
        <thead className="bg-[#527E4B] text-white text-xs uppercase">
          <tr>
            <th className="px-6 py-3 font-bold">Nombre</th>
            <th className="px-6 py-3 font-bold">Usuario</th>
            <th className="px-6 py-3 font-bold">Correo</th>
            <th className="px-6 py-3 font-bold">Rol</th>
            <th className="px-6 py-3 font-bold">Estado</th>
            <th className="px-6 py-3 font-bold text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {usuarios.map((usuario) => (
            <tr key={usuario.id} className="bg-white hover:bg-gray-50">
              <td className="px-6 py-4 font-medium text-gray-900">{usuario.nombre}</td>
              <td className="px-6 py-4 text-gray-600">{usuario.username}</td>
              <td className="px-6 py-4 text-gray-600">{usuario.correo}</td>
              <td className="px-6 py-4 text-gray-600">{usuario.rol}</td>
              <td className="px-6 py-4">
                <span
                  className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    usuario.activo
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-600'
                  }`}
                >
                  {usuario.activo ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td className="px-6 py-4 text-right space-x-2">
                <Button
                  variant={usuario.activo ? 'danger' : 'primary'}
                  size="sm"
                  pill
                  onClick={() => onToggleEstado(usuario.id, !usuario.activo)}
                >
                  {usuario.activo ? 'Desactivar' : 'Activar'}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  pill
                  disabled={regenerandoId === usuario.id}
                  onClick={() => onRegenerarKey(usuario.id)}
                >
                  {regenerandoId === usuario.id ? '...' : 'Nueva Key'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
