
import { useCallback, useEffect, useRef, useState } from 'react';

import { AuthContext } from './AuthContext.js';

import {
  authRequest,
  getToken,
  setToken,
  setUnauthorizedHandler,
} from '../utils/apiFetch.js';

export default function AuthProvider({ children }) {
  const profileRevision = useRef(0)
  const profileWrite = useRef(null)
  const [user, setUser] = useState(null);

  const [status, setStatus] = useState(
    getToken() ? 'loading' : 'guest'
  );

  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    setUnauthorizedHandler(() => {
      setUser(null);
      setStatus('guest');
    });

    if (getToken()) {
      authRequest('me')
        .then((value) => {
          if (active && getToken()) {
            setUser(value);
            setStatus('ready');
          }
        })
        .catch(() => {
          if (active) {
            setStatus(
              getToken() ? 'offline' : 'guest'
            );
          }
        });
    }

    return () => {
      active = false;
      setUnauthorizedHandler(() => {});
    };
  }, [retry]);

  async function authenticate(path, body) {
    const result = await authRequest(
      path,
      'POST',
      body
    );

    setToken(result.token);
    setUser(result.user);
    setStatus('ready');
  }

  const refreshProfile = useCallback(async () => {
    const token = getToken()
    if (!token) throw new Error('Inicia sesión para continuar.')
    // Si se vuelve a Mi Cuenta durante un guardado, esperar su resultado.
    if (profileWrite.current) await profileWrite.current.catch(() => {})
    if (getToken() !== token) throw new Error('La sesión cambió.')
    const revision = ++profileRevision.current
    const updated = await authRequest('me')
    if (getToken() !== token || profileRevision.current !== revision) {
      throw new Error('La consulta ya no corresponde a la sesión actual.')
    }
    setUser(updated)
    return updated
  }, [])
  async function saveProfile(body) {
    const token = getToken()
    if (!token) throw new Error('Inicia sesión para continuar.')
    if (profileWrite.current) throw new Error('Hay un guardado en curso.')
    const revision = ++profileRevision.current
    const request = authRequest('me', 'PUT', body)
    profileWrite.current = request
    try {
      const updated = await request
      if (getToken() !== token || profileRevision.current !== revision) {
        throw new Error('La sesión cambió durante el guardado. Actualiza tus datos.')
      }
      setUser(updated)
      return updated
    } finally {
      if (profileWrite.current === request) profileWrite.current = null
    }
  }
  function clear() {
    setToken('');
    setUser(null);
    setStatus('guest');
  }

  async function logout() {
    await authRequest('logout', 'POST');
    clear();
  }

  async function changePassword(body) {
    await authRequest(
      'password',
      'PUT',
      body
    );

    clear();
  }

  const value = {
    user,
    status,

    login: (body) =>
      authenticate('login', body),

    register: (body) =>
      authenticate('register', body),

    refreshProfile,
    saveProfile,

    logout,

    changePassword,

    retry: () => {
      setStatus('loading');
      setRetry((n) => n + 1);
    },
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
