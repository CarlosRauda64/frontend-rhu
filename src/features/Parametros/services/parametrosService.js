import { getAuthHeaders, API_BASE_URL } from '../../Auth/services/authService';

export async function fetchParametrosLegales() {
  const response = await fetch(`${API_BASE_URL}/api/parametros-legales`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar parámetros legales');
  }

  return response.json();
}
