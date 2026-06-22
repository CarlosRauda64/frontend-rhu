import { getAuthHeaders, API_BASE_URL } from '../../Auth/services/authService';

export const TIPOS_PLANILLA = [
  { value: 'QUINCENAL', label: 'Quincenal' },
  { value: 'QUINCENA_25', label: 'Quincena 25' },
];

export async function fetchPlanillas() {
  const response = await fetch(`${API_BASE_URL}/api/planillas`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar planillas');
  }

  return response.json();
}

export async function fetchPlanilla(id) {
  const response = await fetch(`${API_BASE_URL}/api/planillas/${id}`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar planilla');
  }

  return response.json();
}

export async function createPlanilla({ periodoMes, tipo, numeroQuincena }) {
  const body = { periodoMes, tipo };
  if (numeroQuincena !== undefined && numeroQuincena !== null) {
    body.numeroQuincena = numeroQuincena;
  }

  const response = await fetch(`${API_BASE_URL}/api/planillas`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al crear planilla');
  }

  return response.json();
}

export async function capturarDetalle(planillaId, payload) {
  const response = await fetch(`${API_BASE_URL}/api/planillas/${planillaId}/detalles`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al capturar detalle');
  }

  return response.json();
}

export async function calcularPlanilla(planillaId) {
  const response = await fetch(`${API_BASE_URL}/api/planillas/${planillaId}/calcular`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al calcular planilla');
  }

  return response.json();
}

export async function aprobarPlanilla(planillaId) {
  const response = await fetch(`${API_BASE_URL}/api/planillas/${planillaId}/aprobar`, {
    method: 'POST',
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al aprobar planilla');
  }

  return response.json();
}

export async function exportarPlanillaPdf(planillaId) {
  const response = await fetch(`${API_BASE_URL}/api/planillas/${planillaId}/exportar/pdf`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al exportar planilla');
  }

  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `planilla_${planillaId}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
}

export async function fetchBoleta(planillaId, empleadoId) {
  const response = await fetch(`${API_BASE_URL}/api/planillas/${planillaId}/empleados/${empleadoId}/boleta`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Error al cargar boleta');
  }

  return response.json();
}

export function nombreEstadoPlanilla(estado) {
  switch (estado) {
    case 'BORRADOR': return 'Borrador';
    case 'CALCULADA': return 'Calculada';
    case 'APROBADA': return 'Aprobada';
    default: return estado;
  }
}

export function colorEstadoPlanilla(estado) {
  switch (estado) {
    case 'BORRADOR': return 'bg-gray-100 text-gray-700';
    case 'CALCULADA': return 'bg-blue-100 text-blue-700';
    case 'APROBADA': return 'bg-green-100 text-green-700';
    default: return 'bg-gray-100 text-gray-700';
  }
}
