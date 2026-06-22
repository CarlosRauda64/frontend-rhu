const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const TOKEN_KEY = 'laCestaApiKey';
const USER_KEY = 'laCestaUser';

export async function login({ usuario, password }) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario: usuario.trim(), password }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.mensaje || 'Credenciales inválidas');
  }

  const data = await response.json();
  storeSession(data.apiKey, {
    id: data.id,
    nombre: data.nombre,
    username: data.username,
    correo: data.correo,
    rol: data.rol,
  });

  return data;
}

export function storeSession(apiKey, user) {
  localStorage.setItem(TOKEN_KEY, apiKey);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getStoredApiKey() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function isAuthenticated() {
  return !!getStoredApiKey();
}

export function getAuthHeaders() {
  const apiKey = getStoredApiKey();
  return apiKey
    ? { 'X-API-Key': apiKey, 'Content-Type': 'application/json' }
    : { 'Content-Type': 'application/json' };
}

export { API_BASE_URL };
