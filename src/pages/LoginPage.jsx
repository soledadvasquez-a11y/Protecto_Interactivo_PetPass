
import { useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import FormField from '../components/FormField/FormField.jsx';
import Button from '../components/Button/Button.jsx';

import { useAuth } from '../auth/AuthContext.js';

import './LoginPage.css';

function LoginPage() {
  const navigate = useNavigate();

  const { user, status, retry, login } = useAuth();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const pending = useRef(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value,
    }));
  };

  const handleLogin = async () => {
    // Evitar solicitudes duplicadas.
    if (pending.current) return;

    pending.current = true;
    setBusy(true);
    setError('');

    try {
      // Validar correo y contraseña con la API.
      await login(formData);

      // Navegar solamente si el backend acepta el login.
      navigate('/home', { replace: true });
    } catch (e) {
      setError(
        e.message || 'No se pudo iniciar sesión'
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  };

  // Verificación de una sesión existente.
  if (status === 'loading') {
    return (
      <p role="status">
        Validando sesión…
      </p>
    );
  }

  // Error de conexión al restaurar la sesión.
  if (status === 'offline') {
    return (
      <main>
        <p role="alert">
          No se pudo validar la sesión.
        </p>

        <button
          type="button"
          onClick={retry}
        >
          Reintentar
        </button>
      </main>
    );
  }

  // Si ya inició sesión, no debe regresar al login.
  if (user) {
    return <Navigate to="/home" replace />;
  }

  return (
    <main className="login-page">
      {/* Fondo decorativo original */}
      <div
        className="login-page__bg-blob"
        aria-hidden="true"
      />

      <section className="login-page__card">
        {/* Logo original de PetPass */}
        <div className="login-page__brand">
          <span className="login-page__brand-mark">
            PetPass
          </span>
        </div>

        {/* Tarjeta de login */}
        <div className="login-page__box">
          <h1>LOGIN</h1>

          <div className="login-page__form">
            <FormField
              label=""
              type="email"
              value={formData.email}
              placeholder="Correo"
              onChange={handleChange('email')}
            />

            <FormField
              label=""
              type="password"
              value={formData.password}
              placeholder="Contraseña"
              onChange={handleChange('password')}
            />

            <button
              type="button"
              className="login-page__text-action"
              onClick={() =>
                navigate('/recuperar-contrasena')
              }
            >
              Restablecer contraseña
            </button>

            {/* Mostrar errores reales del backend */}
            {error && (
              <p role="alert">
                {error}
              </p>
            )}

            <Button
              variant="primary"
              disabled={busy}
              onClick={handleLogin}
            >
              {busy
                ? 'Ingresando…'
                : 'Iniciar sesión'}
            </Button>

            <button
              type="button"
              className="login-page__register"
              onClick={() =>
                navigate('/registro-tutor')
              }
            >
              ¿Aún no tienes cuenta? Regístrate
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
