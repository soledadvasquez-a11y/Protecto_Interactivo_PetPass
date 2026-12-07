
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Printer, FileDown, ExternalLink, Copy } from 'lucide-react';
import QRCode from 'react-qr-code';

import Button from '../components/Button/Button.jsx';
import { apiFetch } from '../utils/apiFetch.js';
import { useAuth } from '../auth/AuthContext.js';
import { profileUrl } from '../utils/resourceUi.js';


import './DigitalCardPage.css';
import '../components/ResourceUx.css';

function DigitalCardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { id } = useParams();

  const cardRef = useRef(null);

  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');
  const [copyResult, setCopyResult] = useState(null);

  // Cargar los datos de la mascota desde la API
  useEffect(() => {
    let active = true;

    async function loadPet() {
      setLoading(true);
      setError('');
      setPet(null);
      setCopyResult(null);

      try {
        const response = await apiFetch(`/api/mascotas/${id}`);
        const data = await response.json();

        if (!active) return;

        if (response.ok) {
          setPet(data);
        } else {
          setError(data.error || 'No se pudo cargar la mascota.');
        }
      } catch {
        if (active) {
          setError('No se pudo conectar con la API. ¿Está encendida?');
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
  }, [id]);

  // Abrir la ventana de impresión del navegador
  const handlePrint = () => {
    window.print();
  };

  // Copiar el enlace público, con alternativa manual para HTTP local
  const handleCopyPublicLink = async () => {
    const url = profileUrl(pet?.publicId);
    if (!url) return;

    setCopyResult(null);

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Portapapeles no disponible');
      }

      await navigator.clipboard.writeText(url);
      setCopyResult({ url, manual: false });
    } catch {
      setCopyResult({ url, manual: true });
    }
  };

  // Generar y descargar directamente el carnet en PDF
  const handleDownloadPDF = async () => {
    if (!cardRef.current || !pet || downloading) return;

    setDownloading(true);
    setDownloadError('');

    try {
      const [{ default: html2canvas }, { jsPDF }] =
        await Promise.all([
          import('html2canvas'),
          import('jspdf'),
        ]);

      // Esperar a que las fuentes estén disponibles
      await document.fonts.ready;

      // Esperar a que carguen las imágenes del carnet
      const images = Array.from(
        cardRef.current.querySelectorAll('img')
      );

      await Promise.all(
        images.map((img) => {
          if (img.complete) return Promise.resolve();

          return new Promise((resolve) => {
            img.addEventListener('load', resolve, { once: true });
            img.addEventListener('error', resolve, { once: true });
          });
        })
      );

      if (!cardRef.current) return;

      // Capturar únicamente el carnet
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#8da7cc',
        logging: false,
      });

      if (!canvas.width || !canvas.height) {
        throw new Error('La captura del carnet está vacía.');
      }

      const image = canvas.toDataURL('image/png');

      // Crear un documento PDF tamaño A4
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const margin = 15;
      const maxWidth = pageWidth - margin * 2;
      const maxHeight = pageHeight - margin * 2;

      const ratio = canvas.width / canvas.height;

      let imageWidth = maxWidth;
      let imageHeight = imageWidth / ratio;

      // Ajustar el carnet sin deformarlo
      if (imageHeight > maxHeight) {
        imageHeight = maxHeight;
        imageWidth = imageHeight * ratio;
      }

      const positionX = (pageWidth - imageWidth) / 2;
      const positionY = margin;

      pdf.addImage(
        image,
        'PNG',
        positionX,
        positionY,
        imageWidth,
        imageHeight
      );

      // Crear un nombre seguro para el archivo
      const safeName = String(pet.name || 'mascota')
        .replace(/[^\p{L}\p{N}-]+/gu, '_');

      pdf.save(`PetPass_Carnet_${safeName}.pdf`);
    } catch (err) {
      console.error('Error al generar el PDF:', err);

      setDownloadError(
        'No se pudo generar el PDF. Puedes usar Imprimir y elegir Guardar como PDF.'
      );
    } finally {
      setDownloading(false);
    }
  };

  // Pantalla de carga
  if (loading) {
    return (
      <main className="page digital-card-page">
        <header className="digital-card-page__heading">
          <h1>Carnet digital</h1>
        </header>

        <p role="status">Cargando mascota…</p>
      </main>
    );
  }

  // Pantalla de error
  if (error || !pet) {
    return (
      <main className="page digital-card-page">
        <header className="digital-card-page__heading">
          <h1>Carnet digital</h1>
        </header>

        <p role="alert">
          {error || 'No se encontró la mascota.'}
        </p>

        <div className="digital-card-page__actions">
          <Button
            variant="secondary"
            onClick={() => navigate('/mascotas')}
          >
            Volver a Mis Mascotas
          </Button>
        </div>
      </main>
    );
  }

  const publicUrl = profileUrl(pet.publicId);

  return (
    <main className="page digital-card-page">

      {/* Encabezado de la página */}
      <header className="digital-card-page__heading">
        <h1>Carnet digital</h1>
        <p>Identificación digital de tu mascota.</p>
      </header>

      {/* Carnet que se imprime y descarga */}
      <section
        ref={cardRef}
        className="digital-card-page__card"
        aria-label={`Carnet digital de ${pet.name}`}
      >

        {/* Fotografía e información */}
        <div className="digital-card-page__pet">

          <div className="digital-card-page__photo">
            {pet.photo ? (
              <img
                src={pet.photo}
                alt={`Fotografía de ${pet.name}`}
                crossOrigin="anonymous"
              />
            ) : (
              <span aria-label="Sin fotografía">🐾</span>
            )}
          </div>

          <div className="digital-card-page__pet-details">
            <h2>{pet.name}</h2>

            <p>
              {pet.species}
              {pet.breed ? ` · ${pet.breed}` : ''}
            </p>

            {pet.age && <p>{pet.age}</p>}
          </div>
        </div>

        {/* Datos del tutor y de la mascota */}
        <div className="digital-card-page__info">
          <div>
            <span>Tutor</span>
            <strong>{user?.name || 'Tutor'}</strong>
          </div>

          <div>
            <span>ID PetPass</span>
            <strong>PP-{pet.id}</strong>
          </div>
        </div>

        {/* Código QR */}
        <div className="digital-card-page__qr">
          {publicUrl ? (
            <>
              <div className="digital-card-page__qr-frame">
                <QRCode
                  value={publicUrl}
                  size={180}
                  bgColor="#ffffff"
                  fgColor="#243956"
                  aria-label="Código QR del perfil público"
                />
              </div>

              <p>Escanea para ver mi perfil público</p>
            </>
          ) : (
            <p role="alert">
              No se pudo generar el enlace público.
            </p>
          )}
        </div>
      </section>

      {/* Botones de acciones */}
      <div className="digital-card-page__actions">

        <div className="digital-card-page__action-grid">

          {/* Imprimir */}
          <Button
            variant="secondary"
            onClick={handlePrint}
          >
            <Printer size={20} aria-hidden="true" />
            <span>Imprimir</span>
          </Button>

          {/* Descargar PDF */}
          <Button
            variant="primary"
            onClick={handleDownloadPDF}
            disabled={downloading}
          >
            <FileDown size={20} aria-hidden="true" />

            <span>
              {downloading
                ? 'Generando PDF...'
                : 'Descargar PDF'}
            </span>
          </Button>
        </div>

        {/* Ver perfil público */}
        <Button
          variant="secondary"
          disabled={!publicUrl}
          onClick={() =>
            navigate(
              `/mascotas/${pet.publicId}/perfil-publico`
            )
          }
        >
          <ExternalLink size={20} aria-hidden="true" />
          <span>Ver perfil público</span>
        </Button>

        {/* Copiar enlace público */}
        <Button
          variant="secondary"
          disabled={!publicUrl}
          onClick={handleCopyPublicLink}
        >
          <Copy size={20} aria-hidden="true" />
          <span>Copiar enlace público</span>
        </Button>

        {copyResult && copyResult.url === publicUrl && (
          <>
            <p className="digital-card-page__copy-message" role="status">
              {copyResult.manual
                ? 'Selecciona y copia manualmente el enlace.'
                : 'Enlace copiado correctamente.'}
            </p>

            {copyResult.manual && (
              <input
                className="digital-card-page__public-link"
                aria-label="Enlace público del carnet"
                type="text"
                value={publicUrl}
                readOnly
                onFocus={(event) => event.target.select()}
              />
            )}
          </>
        )}

        {/* Error de descarga */}
        {downloadError && (
          <p
            className="digital-card-page__download-error"
            role="alert"
          >
            {downloadError}
          </p>
        )}
      </div>
    </main>
  );
}

export default DigitalCardPage;
