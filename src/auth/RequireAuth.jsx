
import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from './AuthContext.js';

export default function RequireAuth() {
  const { status, user, retry } = useAuth();

  if (status === 'loading') {
    return (
      <p role="status">
        Validando sesión…
      </p>
    );
  }

  if (status === 'offline') {
    return (
      <main>
        <p role="alert">
          No se pudo validar la sesión.
          Comprueba la conexión.
        </p>

        <button onClick={retry}>
          Reintentar
        </button>
      </main>
    );
  }

  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
}
