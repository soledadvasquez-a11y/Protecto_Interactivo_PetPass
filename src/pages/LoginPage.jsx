
import { useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import { AuthField, AuthNotice } from '../components/AuthFields.jsx';
import { emailError, errorMessage } from '../utils/authForms.js';
import Button from '../components/Button/Button.jsx';

import { useAuth } from '../auth/AuthContext.js';

import './LoginPage.css';

function LoginPage() {
  const navigate = useNavigate();

  const { user, status, retry, login } = useAuth();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [fields, setFields] = useState({});

  const pending = useRef(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (field) => (value) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
    setFields(old => ({...old, [field]: ''}));
    setError('');
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    // Evitar solicitudes duplicadas.
    if (pending.current) return;

    const errors = {email: emailError(formData.email), password: !formData.password ? 'Introduce tu contraseña.' : ''};
    setFields(errors); setError('');
    if (errors.email || errors.password) return;
    pending.current = true;
    setBusy(true);
    setError('');

    try {
      // Validar correo y contraseña con la API.
      await login({ ...formData, email: formData.email.trim() });

      // Navegar solamente si el backend acepta el login.
      navigate('/home', { replace: true });
    } catch (e) {
      setError(
        errorMessage(e, 'No se pudo iniciar sesión.')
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

          <form className="login-page__form" onSubmit={handleLogin} noValidate>
            <AuthField label="Correo electrónico" type="email" value={formData.email} onChange={handleChange('email')} autoComplete="email" placeholder="Correo" error={fields.email} disabled={busy}/>
            <AuthField label="Contraseña" type="password" value={formData.password} onChange={handleChange('password')} autoComplete="current-password" placeholder="Contraseña" error={fields.password} disabled={busy}/>

            <button
              type="button"
              className="login-page__text-action"
              disabled={busy}
              onClick={() =>
                navigate('/recuperar-contrasena')
              }
            >
              Restablecer contraseña
            </button>

            {/* Mostrar errores reales del backend */}
            <AuthNotice>{error}</AuthNotice>

            <Button
              variant="primary"
              disabled={busy}
              type="submit"
            >
              {busy
                ? 'Ingresando…'
                : 'Iniciar sesión'}
            </Button>

            <button
              type="button"
              className="login-page__register"
              disabled={busy}
              onClick={() =>
                navigate('/registro-tutor')
              }
            >
              ¿Aún no tienes cuenta? Regístrate
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
