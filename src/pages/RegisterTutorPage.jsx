
import { useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import FormField from '../components/FormField/FormField.jsx';
import Button from '../components/Button/Button.jsx';

import { useAuth } from '../auth/AuthContext.js';

import './RegisterTutorPage.css';

function RegisterTutorPage() {
  const navigate = useNavigate();

  const { register, user, status, retry } = useAuth();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));

    if (error) {
      setError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Evitar solicitudes duplicadas.
    if (pending.current) return;

    const {
      name,
      email,
      phone,
      password,
      confirmPassword,
    } = formData;

    // Validar campos obligatorios.
    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      password.length < 8 ||
      password.length > 128
    ) {
      setError(
        'Completa nombre, correo, teléfono y una contraseña de 8 a 128 caracteres.'
      );
      return;
    }

    // Comprobar que las contraseñas coincidan.
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    pending.current = true;
    setBusy(true);
    setError('');

    try {
      // Registrar el tutor mediante la API ECM.
      await register({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      });

      // Solo navegar si el backend confirma el registro.
      navigate('/home', { replace: true });
    } catch (e) {
      setError(
        e.message || 'No se pudo registrar el tutor.'
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  };

  // Comprobar una sesión existente.
  if (status === 'loading') {
    return <p role="status">Validando sesión…</p>;
  }

  // Permitir reintentar si falla la conexión.
  if (status === 'offline') {
    return (
      <main>
        <p role="alert">
          No se pudo validar la sesión.
        </p>

        <button type="button" onClick={retry}>
          Reintentar
        </button>
      </main>
    );
  }

  // Una persona autenticada no necesita registrarse otra vez.
  if (user) {
    return <Navigate to="/home" replace />;
  }

  return (
    <main className="register-tutor-page">
      <div className="register-tutor-page__content">
        <button
          type="button"
          className="register-tutor-page__back"
          onClick={() => navigate('/login')}
        >
          ← Volver
        </button>

        <header className="register-tutor-page__heading">
          <span className="register-tutor-page__brand">
            PetPass
          </span>

          <h1>Registro de Tutor</h1>

          <p>
            Crea tu cuenta para gestionar la vida de tu mascota
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="register-tutor-page__form"
        >
          <FormField
            label="Nombre Completo"
            value={formData.name}
            onChange={handleChange('name')}
            placeholder="Ej. Ana Pérez"
          />

          <FormField
            label="Correo Electrónico"
            type="email"
            value={formData.email}
            onChange={handleChange('email')}
            placeholder="ejemplo@correo.com"
          />

          <FormField
            label="Teléfono / WhatsApp"
            value={formData.phone}
            onChange={handleChange('phone')}
            placeholder="+591 ..."
          />

          <FormField
            label="Contraseña"
            type="password"
            value={formData.password}
            onChange={handleChange('password')}
            placeholder="••••••••"
          />

          <FormField
            label="Confirmar contraseña"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange('confirmPassword')}
            placeholder="Repite tu contraseña"
          />

          {/* Mostrar errores del formulario o de la API. */}
          {error && (
            <p
              className="register-tutor-page__error"
              role="alert"
            >
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            disabled={busy}
          >
            {busy ? 'Registrando…' : 'Registrarme'}
          </Button>

          <button
            type="button"
            className="register-tutor-page__login"
            onClick={() => navigate('/login')}
          >
            ¿Ya tienes cuenta? Inicia sesión
          </button>
        </form>
      </div>
    </main>
  );
}

export default RegisterTutorPage;
