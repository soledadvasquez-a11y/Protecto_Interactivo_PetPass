
const API_BASE_URL = (import.meta.env.VITE_API_URL || '')
  .trim()
  .replace(/\/+$/, '');

const KEY = 'petpass.ecm.token';

let token = sessionStorage.getItem(KEY) || '';
let onUnauthorized = () => {};

export function getToken() {
  return token;
}

export function setToken(value) {
  token = value || '';

  if (token) {
    sessionStorage.setItem(KEY, token);
  } else {
    sessionStorage.removeItem(KEY);
  }
}

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

export async function apiFetch(path, options = {}) {
  if (typeof path !== 'string' || !path.startsWith('/api/')) {
    throw new Error('Ruta de API inválida');
  }

  const headers = new Headers(options.headers);

  const needsToken =
    /^\/api\/(auth\/(me|password|logout)(?:\?|$)|mascotas(?:\/|\?|$)|historial(?:\/|\?|$)|alertas(?:\/|\?|$))/.test(path);

  const sentToken = needsToken ? token : '';

  if (sentToken) {
    headers.set('Authorization', `Bearer ${sentToken}`);
  }

  const timeout = AbortSignal.timeout(90000);

  const signal = options.signal
    ? AbortSignal.any([options.signal, timeout])
    : timeout;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    signal,
  });

  if (
    response.status === 401 &&
    sentToken &&
    sentToken === token
  ) {
    setToken('');
    onUnauthorized();
  }

  return response;
}

export async function authRequest(
  path,
  method = 'GET',
  body
) {
  const response = await apiFetch(`/api/auth/${path}`, {
    method,

    ...(body === undefined
      ? {}
      : {
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(body),
        }),
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok || !data) {
    throw new Error(
      data?.error || 'No se pudo completar la solicitud'
    );
  }

  return data;
}
