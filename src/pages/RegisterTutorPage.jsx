
import { useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import { AuthField, PhoneField, AuthNotice } from '../components/AuthFields.jsx';
import { splitPhone, phoneValue, registerErrors, hasErrors, errorMessage } from '../utils/authForms.js';
import Button from '../components/Button/Button.jsx';

import { useAuth } from '../auth/AuthContext.js';

import './RegisterTutorPage.css';

function RegisterTutorPage() {
  const navigate = useNavigate();

  const { register, user, status, retry } = useAuth();

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [fields, setFields] = useState({});
  const pending = useRef(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: splitPhone(),
    password: '',
    confirmPassword: '',
  });

  const handleChange = (field) => (value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setError('');
    setFields(old => ({...old, [field === 'confirmPassword' ? 'confirm' : field]: '', ...(field === 'password' ? {confirm: ''} : {})}));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Evitar solicitudes duplicadas.
    if (pending.current) return;

    const errors = registerErrors(formData);
    setFields(errors); setError('');
    if (hasErrors(errors)) return;
    const {name, email, phone, password} = formData;

    pending.current = true;
    setBusy(true);
    setError('');

    try {
      // Registrar el tutor mediante la API ECM.
      await register({
        name: name.trim(),
        email: email.trim(),
        phone: phoneValue(phone),
        password,
      });

      // Solo navegar si el backend confirma el registro.
      navigate('/home', { replace: true });
    } catch (e) {
      setError(
        errorMessage(e, 'No se pudo registrar el tutor.')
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
              disabled={busy}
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
          onSubmit={handleSubmit} noValidate
          className="register-tutor-page__form"
        >
          <AuthField label="Nombre completo *" value={formData.name} onChange={handleChange('name')} placeholder="Ej. Ana Pérez" error={fields.name} maxLength={100} disabled={busy}/>
          <AuthField label="Correo electrónico *" type="email" value={formData.email} onChange={handleChange('email')} autoComplete="email" placeholder="ejemplo@correo.com" error={fields.email} disabled={busy}/>
          <PhoneField label="Teléfono / WhatsApp *" value={formData.phone} onChange={handleChange('phone')} error={fields.phone} disabled={busy}/>
          <AuthField label="Contraseña *" type="password" value={formData.password} onChange={handleChange('password')} autoComplete="new-password" hint="Entre 8 y 128 caracteres." error={fields.password} disabled={busy}/>
          <AuthField label="Confirmar contraseña *" type="password" value={formData.confirmPassword} onChange={handleChange('confirmPassword')} autoComplete="new-password" error={fields.confirm} disabled={busy}/>
          <AuthNotice>{error}</AuthNotice>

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
              disabled={busy}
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
