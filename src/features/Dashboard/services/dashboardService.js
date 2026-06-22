import { getAuthHeaders, API_BASE_URL } from '../../Auth/services/authService';

export async function fetchDashboard() {
  const response = await fetch(`${API_BASE_URL}/api/dashboard`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar el dashboard');
  }

  return response.json();
}

export async function fetchEmpleadosContadores() {
  const response = await fetch(`${API_BASE_URL}/api/empleados/contadores`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar contadores');
  }

  return response.json();
}
