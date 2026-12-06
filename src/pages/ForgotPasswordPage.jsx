
import { useNavigate } from 'react-router-dom';

import Button from '../components/Button/Button.jsx';
import { AuthNotice } from '../components/AuthFields.jsx';

import './ForgotPasswordPage.css';

function ForgotPasswordPage() {
  const navigate = useNavigate();

  return (
    <main className="forgot-page">
      {/* Conservamos el fondo original */}
      <div
        className="forgot-page__bg-blob"
        aria-hidden="true"
      />

      <section className="forgot-page__card">
        {/* Logo de PetPass */}
        <div className="forgot-page__brand">
          <span className="forgot-page__brand-mark">
            PetPass
          </span>
        </div>

        {/* Tarjeta de recuperación */}
        <div className="forgot-page__box">
          <h1>Recuperar contraseña</h1>

          <AuthNotice type="info">La recuperación por correo todavía no está disponible. No se ha enviado ninguna solicitud. Si tienes acceso a tu cuenta, cambia la contraseña desde Mi Cuenta.</AuthNotice>

          <div className="forgot-page__form">
            <Button
              variant="primary"
              onClick={() => navigate('/login')}
            >
              Volver al inicio de sesión
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ForgotPasswordPage;
