
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  PawPrint,
  AlertTriangle,
  UserRound,
  ShieldCheck,
  Phone,
  MessageCircle,
  MapPin,
  LocateFixed,
  RefreshCw,
  LoaderCircle,
  ExternalLink,
} from 'lucide-react';

import {
  PUBLIC_ID,
  resourceRequest,
  contactPhone,
  whatsappUrl,
  gpsLink,
} from '../utils/resourceUi.js';

import './PublicPetProfilePage.css';

function PublicPetProfilePage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);

  const [gps, setGps] = useState('');
  const [gpsError, setGpsError] = useState('');
  const [gpsBusy, setGpsBusy] = useState(false);

  // Cargar el perfil público
  useEffect(() => {
    let active = true;

    async function loadPet() {
      setLoading(true);
      setPet(null);
      setError('');
      setGps('');
      setGpsError('');

      try {
        if (!PUBLIC_ID.test(id || '')) {
          throw new Error(
            'Este carnet es antiguo o inválido. Solicita un QR actualizado.'
          );
        }

        const result = await resourceRequest(
          `/api/publico/mascotas/${id}`
        );

        if (active) {
          setPet(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err?.message || 'No se pudo cargar el perfil.'
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadPet();

    return () => {
      active = false;
    };
  }, [id, retry]);

  // Volver a la pantalla anterior de PetPass
  function handleBack() {
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }

  // Datos de contacto autorizados
  const phone = contactPhone(pet?.tutor?.phone);

  const message = `Hola, vi el perfil PetPass de ${
    pet?.name || 'tu mascota'
  }.`;

  const isLost = pet?.status === 'lost';

  // Preparar la ubicación solo con autorización del navegador
  async function handleLocation() {
    if (gpsBusy) return;

    setGpsBusy(true);
    setGps('');
    setGpsError('');

    try {
      const result = await gpsLink();
      setGps(result);
    } catch (err) {
      setGpsError(
        err?.message || 'No se pudo obtener tu ubicación.'
      );
    } finally {
      setGpsBusy(false);
    }
  }

  return (
    <main className="public-pet-page">
      <div className="public-pet-page__container">

        {/* ENCABEZADO SENCILLO */}
        <header className="public-pet-page__header">
          <button
            type="button"
            className="public-pet-page__back"
            onClick={handleBack}
            aria-label="Volver a la página anterior"
          >
            <ArrowLeft size={19} aria-hidden="true" />
            <span>Volver</span>
          </button>

          <span className="public-pet-page__brand">
            PetPass
          </span>
        </header>

        {/* CARGANDO */}
        {loading && (
          <section
            className="public-pet-page__state"
            role="status"
          >
            <LoaderCircle
              size={32}
              className="public-pet-page__spinner"
              aria-hidden="true"
            />

            <h1>Cargando perfil...</h1>

            <p>
              Consultando la información de la mascota.
            </p>
          </section>
        )}

        {/* ERROR */}
        {!loading && (error || !pet) && (
          <section className="public-pet-page__state">
            <AlertTriangle
              size={36}
              className="public-pet-page__error-icon"
              aria-hidden="true"
            />

            <h1>Perfil no disponible</h1>

            <p role="alert">
              {error || 'No encontramos esta mascota.'}
            </p>

            <button
              type="button"
              className="public-pet-page__button public-pet-page__button--primary"
              onClick={() => setRetry((value) => value + 1)}
            >
              <RefreshCw size={17} aria-hidden="true" />
              Reintentar
            </button>
          </section>
        )}

        {/* PERFIL DE LA MASCOTA */}
        {!loading && !error && pet && (
          <section className="public-pet-page__card">

            {/* FOTO Y DATOS */}
            <div className="public-pet-page__identity">

              <div className="public-pet-page__photo-box">
                {pet.photo ? (
                  <img
                    src={pet.photo}
                    alt={`Fotografía de ${pet.name}`}
                    className="public-pet-page__photo"
                  />
                ) : (
                  <div className="public-pet-page__no-photo">
                    <PawPrint
                      size={42}
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>

              <div className="public-pet-page__pet-info">
                <h1>{pet.name}</h1>

                <p>
                  {pet.species || 'Mascota'}
                  {pet.breed ? ` · ${pet.breed}` : ''}
                </p>

                {isLost && (
                  <span className="public-pet-page__status">
                    <AlertTriangle
                      size={14}
                      aria-hidden="true"
                    />
                    Mascota perdida
                  </span>
                )}

                {pet.color && (
                  <span className="public-pet-page__color">
                    Color: {pet.color}
                  </span>
                )}
              </div>
            </div>

            <div className="public-pet-page__divider" />

            {/* INFORMACIÓN DEL TUTOR */}
            <div className="public-pet-page__tutor">

              <div className="public-pet-page__tutor-icon">
                <UserRound
                  size={22}
                  aria-hidden="true"
                />
              </div>

              <div>
                <span>Tutor</span>

                <strong>
                  {pet.tutor?.name ||
                    'Nombre no compartido'}
                </strong>
              </div>
            </div>

            {/* CONTACTO AUTORIZADO */}
            {phone ? (
              <>
                <div className="public-pet-page__actions">

                  <a
                    href={`tel:${phone}`}
                    className="public-pet-page__button public-pet-page__button--primary"
                  >
                    <Phone
                      size={18}
                      aria-hidden="true"
                    />
                    Llamar
                  </a>

                  <a
                    href={whatsappUrl(phone, message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="public-pet-page__button public-pet-page__button--whatsapp"
                  >
                    <MessageCircle
                      size={18}
                      aria-hidden="true"
                    />
                    WhatsApp
                  </a>

                </div>

                {/* UBICACIÓN */}
                <div className="public-pet-page__location">

                  <p>
                    ¿Encontraste a esta mascota?
                    Puedes compartir tu ubicación con su tutor.
                  </p>

                  <button
                    type="button"
                    onClick={handleLocation}
                    disabled={gpsBusy}
                    className="public-pet-page__button public-pet-page__button--location"
                  >
                    {gpsBusy ? (
                      <LoaderCircle
                        size={18}
                        className="public-pet-page__spinner"
                        aria-hidden="true"
                      />
                    ) : (
                      <LocateFixed
                        size={18}
                        aria-hidden="true"
                      />
                    )}

                    {gpsBusy
                      ? 'Obteniendo ubicación...'
                      : 'Preparar mi ubicación'}
                  </button>

                  {/* ENLACE PREPARADO */}
                  {gps && (
                    <div className="public-pet-page__gps-result">

                      <p role="status">
                        Tu ubicación está preparada.
                        No se envió automáticamente.
                      </p>

                      <a
                        href={gps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="public-pet-page__button public-pet-page__button--outline"
                      >
                        <MapPin
                          size={17}
                          aria-hidden="true"
                        />
                        Revisar en Maps
                        <ExternalLink
                          size={14}
                          aria-hidden="true"
                        />
                      </a>

                      <a
                        href={whatsappUrl(
                          phone,
                          `${message} Mi ubicación: ${gps}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="public-pet-page__button public-pet-page__button--whatsapp"
                      >
                        <MessageCircle
                          size={17}
                          aria-hidden="true"
                        />
                        Enviar por WhatsApp
                      </a>

                    </div>
                  )}

                  {gpsError && (
                    <p
                      className="public-pet-page__gps-error"
                      role="alert"
                    >
                      {gpsError}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="public-pet-page__privacy">
                <ShieldCheck
                  size={20}
                  aria-hidden="true"
                />

                <p>
                  El tutor no autorizó compartir su teléfono.
                </p>
              </div>
            )}

          </section>
        )}

      </div>
    </main>
  );
}

export default PublicPetProfilePage;
