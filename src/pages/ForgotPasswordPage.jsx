
import { useNavigate } from 'react-router-dom';

import Button from '../components/Button/Button.jsx';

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

          <p className="forgot-page__description">
            El envío de correos para recuperar la contraseña
            todavía no está habilitado.

            No se ha enviado ninguna solicitud.

            Si tienes acceso a tu cuenta, puedes cambiar tu
            contraseña desde la sección Mi Cuenta.
          </p>

          <div className="forgot-page__form">
            <Button
              variant="primary"
              onClick={() => navigate('/login')}
            >
              Volver al login
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ForgotPasswordPage;
