import { getAuthHeaders, API_BASE_URL } from '../../Auth/services/authService';

export async function fetchUsuarios() {
  const response = await fetch(`${API_BASE_URL}/api/usuarios`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar usuarios');
  }

  return response.json();
}

export async function createUsuario({ nombre, username, correo, rol, password }) {
  const response = await fetch(`${API_BASE_URL}/api/usuarios`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ nombre, username, correo, rol, password }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al crear usuario');
  }

  return response.json();
}

export async function cambiarEstadoUsuario(id, activar) {
  const action = activar ? 'activar' : 'inactivar';
  const response = await fetch(`${API_BASE_URL}/api/usuarios/${id}/${action}`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cambiar estado');
  }

  return response.json();
}

export async function regenerarApiKey(id) {
  const response = await fetch(`${API_BASE_URL}/api/usuarios/${id}/regenerar-api-key`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al regenerar API key');
  }

  return response.json();
}
