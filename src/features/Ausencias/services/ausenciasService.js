import { getAuthHeaders, API_BASE_URL } from '../../Auth/services/authService';

export const TIPOS_AUSENCIA = [
  { value: 'FALTA_INJUSTIFICADA', label: 'Falta Injustificada' },
  { value: 'PERMISO_CON_GOCE', label: 'Permiso con Goce de Sueldo' },
  { value: 'PERMISO_SIN_GOCE', label: 'Permiso sin Goce de Sueldo' },
  { value: 'AUSENCIA_POR_HORAS', label: 'Ausencia por Horas' },
];

export const TIPOS_INCAPACIDAD = [
  { value: 'INCAPACIDAD_COMUN', label: 'Incapacidad Común (Enfermedad/Accidente)' },
  { value: 'INCAPACIDAD_ISSS_TOTAL', label: 'Incapacidad ISSS Total (Maternidad / Riesgo Profesional)' },
];

// Ausencias
export async function fetchAusenciasPorEmpleado(empleadoId) {
  const response = await fetch(`${API_BASE_URL}/api/empleados/${empleadoId}/ausencias`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar ausencias');
  }
  return response.json();
}

export async function fetchAusenciasPorPeriodo(periodo) {
  const response = await fetch(`${API_BASE_URL}/api/ausencias?periodo=${periodo}`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar ausencias del período');
  }
  return response.json();
}

export async function createAusencia(empleadoId, payload) {
  const response = await fetch(`${API_BASE_URL}/api/empleados/${empleadoId}/ausencias`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al registrar ausencia');
  }
  return response.json();
}

export async function deleteAusencia(empleadoId, ausenciaId) {
  const response = await fetch(`${API_BASE_URL}/api/empleados/${empleadoId}/ausencias/${ausenciaId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al eliminar ausencia');
  }
}

const TIPOS_INCAPACIDAD_VALUES = TIPOS_INCAPACIDAD.map((t) => t.value);

// Incapacidades
export async function fetchIncapacidadesPorEmpleado(empleadoId) {
  // El backend provee un endpoint de conveniencia para listar incapacidades.
  // Si no está disponible o falla, caemos al endpoint de ausencias y filtramos por tipo.
  try {
    const response = await fetch(`${API_BASE_URL}/api/empleados/${empleadoId}/incapacidades`, {
      headers: getAuthHeaders(),
    });
    if (response.ok) return response.json();
  } catch {
    // Fall through al fallback
  }

  const response = await fetch(`${API_BASE_URL}/api/empleados/${empleadoId}/ausencias`, {
    headers: getAuthHeaders(),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar incapacidades');
  }
  const ausencias = await response.json();
  return ausencias.filter((a) => TIPOS_INCAPACIDAD_VALUES.includes(a.tipo));
}


