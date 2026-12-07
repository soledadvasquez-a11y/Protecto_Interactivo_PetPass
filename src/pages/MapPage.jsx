
import { useEffect, useState } from 'react';
import {
  MapPin,
  Navigation,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Trees,
  Cross,
  PawPrint,
  Layers3,
  CheckCircle2,
  AlertCircle,
  LocateFixed,
  ExternalLink,
  LoaderCircle,
} from 'lucide-react';

import SearchBar from '../components/SearchBar/SearchBar.jsx';
import FilterTab from '../components/FilterTab/FilterTab.jsx';
import GeoPlaces from '../components/GeoPlaces.jsx';
import PlaceCard from '../components/PlaceCard/PlaceCard.jsx';

import { placeMapsUrl, gpsLink } from '../utils/resourceUi.js';
import { apiFetch } from '../utils/apiFetch.js';

import './MapPage.css';

const CATEGORIES = [
  { id: 'all', label: 'Todos' },
  { id: 'park', label: 'Parques' },
  { id: 'veterinary', label: 'Veterinarias' },
  { id: 'petFriendly', label: 'Pet Friendly' },
];

const PLACE_CONFIG = {
  park: {
    label: 'Parque',
    Icon: Trees,
  },
  veterinary: {
    label: 'Veterinaria',
    Icon: Cross,
  },
  petFriendly: {
    label: 'Pet Friendly',
    Icon: PawPrint,
  },
};

const INITIAL_VISIBLE_COUNT = 4;

function MapPage() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const [selectedPlaceId, setSelectedPlaceId] = useState(null);
  const [showAllPlaces, setShowAllPlaces] = useState(false);

  const [gps, setGps] = useState('');
  const [gpsError, setGpsError] = useState('');
  const [gpsBusy, setGpsBusy] = useState(false);

  // Geolocalización
  async function locate() {
    setGpsBusy(true);
    setGpsError('');

    try {
      const url = await gpsLink();
      setGps(url);
    } catch (err) {
      setGpsError(
        err?.message || 'No se pudo obtener tu ubicación.'
      );
    } finally {
      setGpsBusy(false);
    }
  }

  // Cargar lugares desde la API
  useEffect(() => {
    let active = true;

    async function loadPlaces() {
      setLoading(true);
      setError('');

      const params = new URLSearchParams();

      if (activeCategory !== 'all') {
        params.set('category', activeCategory);
      }

      if (searchQuery.trim()) {
        params.set('q', searchQuery.trim());
      }

      const queryString = params.toString();

      const url = queryString
        ? `/api/lugares?${queryString}`
        : '/api/lugares';

      try {
        const response = await apiFetch(url);
        const data = await response.json();

        if (!active) return;

        if (response.ok) {
          if (Array.isArray(data)) {
            setPlaces(data);
          } else {
            setPlaces([]);
            setError('La lista de lugares no tiene el formato esperado.');
          }
        } else {
          setPlaces([]);
          setError(data.error || 'No se pudieron cargar los lugares.');
        }
      } catch {
        if (!active) return;

        setPlaces([]);
        setError('No se pudo conectar con la API. ¿Está encendida?');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadPlaces();

    return () => {
      active = false;
    };
  }, [activeCategory, searchQuery]);

  // Lugar seleccionado, sin seleccionar automáticamente el primero
  const selectedPlace =
    places.find(
      (place) =>
        String(place.id) === String(selectedPlaceId)
    ) || null;

  // Lugares visibles en la lista
  const visiblePlaces = showAllPlaces
    ? places
    : places.slice(0, INITIAL_VISIBLE_COUNT);

  const hasMorePlaces =
    places.length > INITIAL_VISIBLE_COUNT;

  function handleCategoryChange(categoryId) {
    setActiveCategory(categoryId);
    setSelectedPlaceId(null);
    setShowAllPlaces(false);
  }

  function handlePlaceSelect(placeId) {
    setSelectedPlaceId(placeId);
  }

  function handleClearSearch() {
    setSearchQuery('');
    setSelectedPlaceId(null);
    setShowAllPlaces(false);
  }

  return (
    <div className="map-page">

      {/* ENCABEZADO Y FILTROS */}
      <header className="map-page__controls">

        <div className="map-page__heading">
          <div>
            <h1>Explorar lugares</h1>
            <p>Descubre espacios para tu mascota</p>
          </div>

          <div className="map-page__heading-icon">
            <MapPin size={23} aria-hidden="true" />
          </div>
        </div>

        <SearchBar
          value={searchQuery}
          placeholder="Buscar lugares..."
          onChange={(event) => {
            setSearchQuery(event.target.value);
            setSelectedPlaceId(null);
            setShowAllPlaces(false);
          }}
          onClear={handleClearSearch}
        />

        <div
          className="map-page__categories"
          role="group"
          aria-label="Categorías de lugares"
        >
          {CATEGORIES.map((category) => (
            <FilterTab
              key={category.id}
              label={category.label}
              active={activeCategory === category.id}
              onClick={() =>
                handleCategoryChange(category.id)
              }
            />
          ))}
        </div>
      </header>

      <main className="map-page__content">

        {/* MAPA INTERACTIVO ORIGINAL */}
        <section
          className="map-page__map-section"
          aria-label="Mapa de lugares"
        >
          <div className="map-page__map-stage">
            <GeoPlaces
              places={places}
              selectedId={selectedPlace?.id}
              onSelect={handlePlaceSelect}
            />
          </div>
        </section>

        {/* UBICACIÓN ACTUAL */}
        <div className="map-page__location-tools">
          <button
            type="button"
            className="map-page__location-button"
            onClick={locate}
            disabled={gpsBusy}
          >
            {gpsBusy ? (
              <LoaderCircle
                size={18}
                className="map-page__spinner"
                aria-hidden="true"
              />
            ) : (
              <LocateFixed size={18} aria-hidden="true" />
            )}

            <span>
              {gpsBusy ? 'Buscando ubicación...' : 'Mi ubicación'}
            </span>
          </button>

          {gps && (
            <a
              href={gps}
              target="_blank"
              rel="noopener noreferrer"
              className="map-page__gps-link"
            >
              <ExternalLink size={16} aria-hidden="true" />
              Ver en Maps
            </a>
          )}
        </div>

        {gpsError && (
          <p className="map-page__message map-page__message--error" role="alert">
            {gpsError}
          </p>
        )}

        {/* ESTADOS DE CARGA */}
        {loading && (
          <div className="map-page__message" role="status">
            <LoaderCircle
              size={20}
              className="map-page__spinner"
              aria-hidden="true"
            />
            Cargando lugares...
          </div>
        )}

        {error && (
          <div
            className="map-page__message map-page__message--error"
            role="alert"
          >
            <AlertCircle size={19} aria-hidden="true" />
            {error}
          </div>
        )}

        {/* INFORMACIÓN DETALLADA DEL LUGAR SELECCIONADO */}
        {!loading && !error && selectedPlace && (
          <section
            className={`map-page__card-container map-page__card-container--${selectedPlace.type}`}
            aria-label={`Información de ${selectedPlace.name}`}
          >
            <div className="map-page__detail-top">
              <span className="map-page__detail-label">
                <MapPin size={15} aria-hidden="true" />
                Lugar seleccionado
              </span>

              <button
                type="button"
                className="map-page__close-detail"
                onClick={() => setSelectedPlaceId(null)}
                aria-label="Cerrar detalles del lugar"
              >
                ×
              </button>
            </div>

            <PlaceCard
              type={selectedPlace.type}
              name={selectedPlace.name}
              address={selectedPlace.address}
              description={selectedPlace.description}
              schedule={selectedPlace.schedule}
            />

            <div className="map-page__detail-footer">
              <div
                className={`map-page__badge ${
                  selectedPlace.locationVerified
                    ? 'map-page__badge--verified'
                    : 'map-page__badge--unverified'
                }`}
              >
                {selectedPlace.locationVerified ? (
                  <CheckCircle2 size={15} aria-hidden="true" />
                ) : (
                  <AlertCircle size={15} aria-hidden="true" />
                )}

                <span>
                  {selectedPlace.locationVerified
                    ? 'Ubicación verificada'
                    : 'Ubicación no verificada'}
                </span>
              </div>

              {placeMapsUrl(selectedPlace) && (
                <a
                  href={placeMapsUrl(selectedPlace)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-page__maps-button"
                >
                  <Navigation size={19} aria-hidden="true" />

                  <span>Abrir en Google Maps</span>

                  <ExternalLink
                    size={15}
                    aria-hidden="true"
                    className="map-page__maps-external"
                  />
                </a>
              )}
            </div>
          </section>
        )}

        {/* LISTADO ORDENADO DE LUGARES */}
        {!loading && !error && (
          <section
            className="map-page__results"
            aria-label="Lista de lugares"
          >
            <div className="map-page__results-heading">
              <div className="map-page__results-title">
                <Layers3 size={19} aria-hidden="true" />

                <h2>
                  {activeCategory === 'all'
                    ? 'Lugares disponibles'
                    : CATEGORIES.find(
                        (category) =>
                          category.id === activeCategory
                      )?.label || 'Lugares'}
                </h2>
              </div>

              <span className="map-page__results-count">
                {places.length}
              </span>
            </div>

            {places.length === 0 ? (
              <div className="map-page__empty">
                <MapPin size={26} aria-hidden="true" />
                <p>No se encontraron lugares.</p>
              </div>
            ) : (
              <>
                <ul className="map-page__places-list">
                  {visiblePlaces.map((place) => {
                    const config =
                      PLACE_CONFIG[place.type] ||
                      PLACE_CONFIG.petFriendly;

                    const Icon = config.Icon;

                    const isSelected =
                      String(selectedPlaceId) ===
                      String(place.id);

                    return (
                      <li key={place.id}>
                        <button
                          type="button"
                          className={`map-page__place-item map-page__place-item--${place.type} ${
                            isSelected
                              ? 'map-page__place-item--selected'
                              : ''
                          }`}
                          onClick={() =>
                            handlePlaceSelect(place.id)
                          }
                          aria-pressed={isSelected}
                        >
                          <span className="map-page__place-icon">
                            <Icon size={21} aria-hidden="true" />
                          </span>

                          <span className="map-page__place-content">
                            <strong>{place.name}</strong>

                            <span className="map-page__place-meta">
                              <span>{config.label}</span>

                              <span className="map-page__meta-dot">
                                ·
                              </span>

                              <span
                                className={
                                  place.locationVerified
                                    ? 'map-page__verification map-page__verification--yes'
                                    : 'map-page__verification'
                                }
                              >
                                {place.locationVerified
                                  ? 'Verificado'
                                  : 'No verificado'}
                              </span>
                            </span>
                          </span>

                          <ChevronRight
                            size={19}
                            className="map-page__place-arrow"
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {hasMorePlaces && (
                  <button
                    type="button"
                    className="map-page__show-more"
                    onClick={() =>
                      setShowAllPlaces(!showAllPlaces)
                    }
                    aria-expanded={showAllPlaces}
                  >
                    {showAllPlaces ? (
                      <>
                        <ChevronUp size={17} />
                        Mostrar menos
                      </>
                    ) : (
                      <>
                        <ChevronDown size={17} />
                        Ver todos los lugares ({places.length})
                      </>
                    )}
                  </button>
                )}
              </>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default MapPage;
