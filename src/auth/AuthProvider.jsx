
import { useEffect, useState } from 'react';

import { AuthContext } from './AuthContext.js';

import {
  authRequest,
  getToken,
  setToken,
  setUnauthorizedHandler,
} from '../utils/apiFetch.js';

export default function AuthProvider({ children }) {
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

  async function saveProfile(body) {
    const updated = await authRequest(
      'me',
      'PUT',
      body
    );

    setUser(updated);

    return updated;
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
