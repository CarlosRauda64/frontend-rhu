import { getAuthHeaders, API_BASE_URL } from '../../Auth/services/authService';

export const DEPARTAMENTOS = [
  'Ventas',
  'Bodega/Inventario',
  'Administración/RR. HH.',
  'Limpieza y mantenimiento',
];

export const TIPOS_CONTRATO = [
  { value: 'TIEMPO_COMPLETO', label: 'Tiempo Completo' },
  { value: 'MEDIO_TIEMPO', label: 'Medio Tiempo' },
  { value: 'POR_HORA', label: 'Por Hora' },
  { value: 'TEMPORAL', label: 'Temporal' },
];

export const SECTORES = [
  { value: 'COMERCIO_SERVICIOS', label: 'Comercio y Servicios' },
  { value: 'INDUSTRIA', label: 'Industria' },
  { value: 'MAQUILA_TEXTIL', label: 'Maquila Textil' },
  { value: 'AGROPECUARIO', label: 'Agropecuario' },
];

export const GENEROS = [
  { value: 'MASCULINO', label: 'Masculino' },
  { value: 'FEMENINO', label: 'Femenino' },
  { value: 'OTRO', label: 'Otro' },
];

export const AFPS = ['CRECER', 'CONFIA'];

export const DEPARTAMENTOS_SV = [
  'Ahuachapán',
  'Cabañas',
  'Chalatenango',
  'Cuscatlán',
  'La Libertad',
  'La Paz',
  'La Unión',
  'Morazán',
  'San Miguel',
  'San Salvador',
  'San Vicente',
  'Santa Ana',
  'Sonsonate',
  'Usulután',
];

export async function fetchEmpleados({ q, estado, departamento } = {}) {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (estado) params.set('estado', estado);
  if (departamento) params.set('departamento', departamento);

  const query = params.toString() ? `?${params.toString()}` : '';
  const response = await fetch(`${API_BASE_URL}/api/empleados${query}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar empleados');
  }

  return response.json();
}

export async function fetchEmpleado(id) {
  const response = await fetch(`${API_BASE_URL}/api/empleados/${id}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar empleado');
  }

  return response.json();
}

export async function createEmpleado(payload) {
  const response = await fetch(`${API_BASE_URL}/api/empleados`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al crear empleado');
  }

  return response.json();
}

export async function updateEmpleado(id, payload) {
  const response = await fetch(`${API_BASE_URL}/api/empleados/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al actualizar empleado');
  }

  return response.json();
}

export async function cambiarEstadoEmpleado(id, estado) {
  const response = await fetch(`${API_BASE_URL}/api/empleados/${id}/estado`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify({ estado }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cambiar estado');
  }

  return response.json();
}

export async function fetchContadores() {
  const response = await fetch(`${API_BASE_URL}/api/empleados/contadores`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar contadores');
  }

  return response.json();
}
