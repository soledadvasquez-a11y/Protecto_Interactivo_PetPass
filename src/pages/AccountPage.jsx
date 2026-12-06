
import { useRef, useState } from 'react';

import FormField from '../components/FormField/FormField.jsx';
import Button from '../components/Button/Button.jsx';
import { useAuth } from '../auth/AuthContext.js';

import './AccountPage.css';

function getProfileForm(user) {
  return {
    name: user?.name ?? '',
    phone: user?.phone ?? '',
    zone: user?.zone ?? '',
    emergencyContact: user?.emergencyContact ?? '',
    shareName: Boolean(user?.shareName),
    sharePhone: Boolean(user?.sharePhone),
  };
}

function AccountPage() {
  const {
    user,
    saveProfile,
    changePassword,
    logout,
  } = useAuth();

  // Datos reales recibidos desde la sesión.
  const [formData, setFormData] = useState(
    () => getProfileForm(user)
  );

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirm: '',
  });

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Evita solicitudes simultáneas.
  const pending = useRef(false);

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handlePasswordChange = (field) => (event) => {
    setPasswords((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  async function run(action) {
    if (pending.current) return;

    pending.current = true;
    setBusy(true);
    setError('');
    setMessage('');

    try {
      await action();
    } catch (e) {
      setError(
        e.message || 'No se pudo completar la operación.'
      );
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  // Guardar cambios reales del perfil.
  const handleSave = (event) => {
    event.preventDefault();

    run(async () => {
      if (!formData.name.trim() || !formData.phone.trim()) {
        throw new Error(
          'El nombre y el teléfono son obligatorios.'
        );
      }

      const updated = await saveProfile({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        zone: formData.zone.trim(),
        emergencyContact: formData.emergencyContact.trim(),
        shareName: formData.shareName,
        sharePhone: formData.sharePhone,
      });

      setFormData(getProfileForm(updated));
      setMessage('Tus datos se guardaron correctamente.');
    });
  };

  // Cambiar contraseña mediante el backend.
  const handleUpdatePassword = (event) => {
    event.preventDefault();

    run(async () => {
      if (!passwords.currentPassword) {
        throw new Error(
          'Ingresa tu contraseña actual.'
        );
      }

      if (passwords.newPassword !== passwords.confirm) {
        throw new Error(
          'Las contraseñas nuevas no coinciden.'
        );
      }

      if (
        passwords.newPassword.length < 8 ||
        passwords.newPassword.length > 128
      ) {
        throw new Error(
          'La nueva contraseña debe tener entre 8 y 128 caracteres.'
        );
      }

      await changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });

      // AuthProvider elimina la sesión tras el cambio.
    });
  };

  return (
    <div className="account-page">
      <h1 className="account-page__title">
        Mi Cuenta
      </h1>

      <section className="account-page__card">
        {/* Conservamos el avatar original */}
        <div className="account-page__avatar-wrapper">
          <div
            className="account-page__avatar"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5e5a57"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="account-page__avatar-icon"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
        </div>

        {/* Nombre real del usuario autenticado */}
        <h2 className="account-page__user-name">
          {user?.name}
        </h2>

        <p>
          Correo: {user?.email} (no editable)
        </p>

        {/* FORMULARIO DE DATOS DEL TUTOR */}
        <form
          className="account-page__form"
          onSubmit={handleSave}
        >
          <FormField
            label="Nombre completo"
            name="name"
            value={formData.name}
            onChange={handleChange('name')}
          />

          <FormField
            label="Teléfono / WhatsApp"
            name="phone"
            value={formData.phone}
            onChange={handleChange('phone')}
          />

          <div className="account-page__address-container">
            <FormField
              label="Zona"
              name="zone"
              value={formData.zone}
              onChange={handleChange('zone')}
            />
          </div>

          <FormField
            label="Contacto de emergencia (opcional)"
            name="emergencyContact"
            value={formData.emergencyContact}
            onChange={handleChange('emergencyContact')}
          />

          {/* CONSENTIMIENTO DE PRIVACIDAD */}
          <label>
            <input
              type="checkbox"
              checked={formData.shareName}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  shareName: event.target.checked,
                }))
              }
            />
            {' '}
            Permitir mostrar mi nombre en el perfil
            público de mi mascota
          </label>

          <label>
            <input
              type="checkbox"
              checked={formData.sharePhone}
              onChange={(event) =>
                setFormData((prev) => ({
                  ...prev,
                  sharePhone: event.target.checked,
                }))
              }
            />
            {' '}
            Permitir mostrar mi teléfono en el perfil
            público (utilizar formato +591...)
          </label>

          <Button
            type="submit"
            variant="primary"
            disabled={busy}
          >
            {busy ? 'Guardando…' : 'Guardar cambios'}
          </Button>

          {message && (
            <p
              className="account-page__success"
              role="status"
            >
              {message}
            </p>
          )}
        </form>

        {/* FORMULARIO DE CONTRASEÑA */}
        <form
          className="account-page__form"
          onSubmit={handleUpdatePassword}
        >
          <h2>Cambiar contraseña</h2>

          <FormField
            label="Contraseña actual"
            type="password"
            value={passwords.currentPassword}
            onChange={handlePasswordChange(
              'currentPassword'
            )}
          />

          <FormField
            label="Nueva contraseña"
            type="password"
            value={passwords.newPassword}
            onChange={handlePasswordChange(
              'newPassword'
            )}
          />

          <FormField
            label="Confirmar nueva contraseña"
            type="password"
            value={passwords.confirm}
            onChange={handlePasswordChange('confirm')}
          />

          <p>
            Después de cambiar la contraseña,
            todas tus sesiones se cerrarán.
            Podrás ingresar con tu nueva contraseña.
          </p>

          <Button
            type="submit"
            variant="primary"
            disabled={busy}
          >
            Cambiar contraseña
          </Button>
        </form>

        {/* MENSAJES DEL BACKEND */}
        {error && (
          <p role="alert">
            {error}
          </p>
        )}

      </section>

      {/* CIERRE DE SESIÓN */}
      <footer className="account-page__footer">
        <Button
          variant="secondary"
          disabled={busy}
          onClick={() => run(logout)}
        >
          Cerrar sesión
        </Button>
      </footer>
    </div>
  );
}

export default AccountPage;
