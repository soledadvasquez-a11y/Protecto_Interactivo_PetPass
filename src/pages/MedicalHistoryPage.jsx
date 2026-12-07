
import {
  useEffect,
  useMemo,
  useState,
} from 'react';

import { useParams } from 'react-router-dom';

import MedicalRecordCard from '../components/MedicalRecordCard/MedicalRecordCard.jsx';
import FormField from '../components/FormField/FormField.jsx';
import Button from '../components/Button/Button.jsx';

import { apiFetch } from '../utils/apiFetch.js';
import './MedicalHistoryPage.css';
import {resourceRequest} from '../utils/resourceUi.js';
import '../components/ResourceUx.css';

const EMPTY_MEDICAL_FORM = {
  type: 'vaccine',
  title: '',
  date: '',
  nextDate: '',
  place: '',
  description: '',
};

const TYPE_OPTIONS = [
  {
    value: 'vaccine',
    label: 'Vacuna',
  },
  {
    value: 'deworming',
    label: 'Desparasitación',
  },
  {
    value: 'consultation',
    label: 'Consulta',
  },
];

const FILTERS = [
  {
    id: 'vaccine',
    label: 'Vacunas',
  },
  {
    id: 'deworming',
    label: 'Desparasitación',
  },
  {
    id: 'consultation',
    label: 'Consultas',
  },
];

function MedicalHistoryPage() {
  const { id } = useParams();

  const [medicalRecords, setMedicalRecords] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  const [formError, setFormError] =
    useState('');

  const [saving, setSaving] =
    useState(false);

  const [activeFilter, setActiveFilter] =
    useState('vaccine');

  const [medicalFormOpen, setMedicalFormOpen] =
    useState(false);

  const [
    medicalFormData,
    setMedicalFormData,
  ] = useState(EMPTY_MEDICAL_FORM);

  const [
    editingRecordId,
    setEditingRecordId,
  ] = useState(null);

  // CARGAR REGISTROS REALES DESDE SQLITE
  useEffect(() => {
    async function loadMedicalRecords() {
      setLoading(true);
      setError('');

      try {
        const response = await apiFetch(
          `/api/mascotas/${id}/historial`
        );

        const data = await response.json();

        if (response.ok) {
          setMedicalRecords(data);
        } else {
          setError(
            data.error ||
              'No se pudo cargar el historial médico.'
          );
        }
      } catch {
        setError(
          'No se pudo conectar con la API. ¿Está encendida?'
        );
      } finally {
        setLoading(false);
      }
    }

    loadMedicalRecords();
  }, [id]);

  // FILTRAR REGISTROS
  const visibleRecords = useMemo(
    () =>
      medicalRecords.filter(
        (record) =>
          record.type === activeFilter
      ),
    [medicalRecords, activeFilter]
  );

  const activeFilterLabel =
    FILTERS.find(
      (filter) => filter.id === activeFilter
    )?.label || '';

  // EDITAR CAMPOS
  const handleMedicalChange =
    (field) => (event) => {
      setMedicalFormData((current) => ({
        ...current,
        [field]: event.target.value,
      }));

      setFormError('');
    };

  // ABRIR FORMULARIO NUEVO
  const handleOpenNewRecord = () => {
    setMedicalFormData({
      ...EMPTY_MEDICAL_FORM,
      type: activeFilter,
    });

    setEditingRecordId(null);
    setFormError('');
    setMedicalFormOpen(true);
  };

  // ABRIR FORMULARIO DE EDICION
  const handleOpenEditRecord = (record) => {
    setMedicalFormData({
      type: record.type,
      title: record.title,
      date: record.date,
      nextDate: record.nextDate ?? '',
      place: record.place,
      description: record.description,
    });

    setEditingRecordId(record.id);
    setFormError('');
    setMedicalFormOpen(true);
  };

  // CERRAR FORMULARIO
  const handleCloseMedicalForm = () => {
    setMedicalFormOpen(false);

    setMedicalFormData(
      EMPTY_MEDICAL_FORM
    );

    setEditingRecordId(null);
    setFormError('');
  };

  // GUARDAR: CONSERVAMOS POST Y PUT
  const handleSaveMedicalRecord = async () => {
    if (
      !medicalFormData.title.trim() ||
      !medicalFormData.date
    ) {
      setFormError(
        'Completa al menos el título y la fecha.'
      );
      return;
    }

    setSaving(true);
    setFormError('');

    try {
      const isEditing =
        editingRecordId !== null;

      const url = isEditing
        ? `/api/historial/${editingRecordId}`
        : `/api/mascotas/${id}/historial`;

      const response = await apiFetch(url, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(medicalFormData),
      });

      const data = await response.json();

      if (!response.ok) {
        setFormError(
          data.error ||
            'No se pudo guardar el registro.'
        );
        return;
      }

      if (isEditing) {
        setMedicalRecords((currentRecords) =>
          currentRecords.map((record) =>
            record.id === data.id
              ? data
              : record
          )
        );
      } else {
        setMedicalRecords((currentRecords) => [
          ...currentRecords,
          data,
        ]);
      }

      setActiveFilter(data.type);
      handleCloseMedicalForm();
    } catch {
      setFormError(
        'No se pudo conectar con la API. ¿Está encendida?'
      );
    } finally {
      setSaving(false);
    }
  };

  async function removeRecord(record){
    if(saving||!window.confirm(`¿Eliminar ${record.title}?`))return;
    setSaving(true);setError('');try{await resourceRequest(`/api/historial/${record.id}`,'DELETE');setMedicalRecords(items=>items.filter(x=>x.id!==record.id));}catch(err){setFormError(err.message);}finally{setSaving(false);}
  }
  const nextControls=medicalRecords.filter(r=>r.nextDate&&r.nextDate>=new Date().toISOString().slice(0,10)).sort((a,b)=>a.nextDate.localeCompare(b.nextDate));
  return (
    <main className="page medical-history-page">

      {/* ENCABEZADO */}
      <header className="medical-history-page__heading">
        <div>
          <h1>Historial Médico</h1>

          <p>
            Consulta y administra los registros
            de salud de tu mascota.
          </p>
        </div>
      </header>

      {nextControls.length>0&&<p className="resource-next">Próximo control: {nextControls[0].title} · {nextControls[0].nextDate}</p>}
      {!medicalFormOpen&&formError&&<p role="alert">{formError}</p>}
      {/* FILTROS EN UNA SOLA FILA */}
      <div className="medical-history-page__filters">
        {FILTERS.map((filter) => {
          const active =
            activeFilter === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              disabled={saving}
              onClick={() =>
                setActiveFilter(filter.id)
              }
              aria-pressed={active}
              className={[
                'medical-history-page__filter',
                active
                  ? 'medical-history-page__filter--active'
                  : '',
              ].join(' ')}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* TITULO, CONTADOR Y BOTON + */}
      <div className="medical-history-page__section-header">
        <div>
          <h2 className="medical-history-page__section-title">
            {activeFilterLabel}
          </h2>

          <p className="medical-history-page__section-count">
            {visibleRecords.length} registro
            {visibleRecords.length === 1 ? '' : 's'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenNewRecord}
          disabled={saving}
          className="medical-history-page__add-button"
          aria-label="Agregar registro médico"
          title="Agregar registro"
        >
          +
        </button>
      </div>

      {/* FORMULARIO ORIGINAL */}
      {medicalFormOpen && (
        <section className="medical-history-page__form">

          <h2>
            {editingRecordId !== null
              ? 'Editar registro'
              : 'Nuevo registro'}
          </h2>

          <FormField
            label="Tipo"
            type="select"
            value={medicalFormData.type}
            options={TYPE_OPTIONS}
            onChange={
              handleMedicalChange('type')
            }
          />

          <FormField
            label="Título"
            type="text"
            value={medicalFormData.title}
            placeholder="Ej. Vacuna antirrábica"
            onChange={
              handleMedicalChange('title')
            }
          />

          <FormField
            label="Fecha"
            type="date"
            value={medicalFormData.date}
            onChange={
              handleMedicalChange('date')
            }
          />

          <FormField
            label="Próxima fecha"
            type="date"
            value={medicalFormData.nextDate}
            onChange={
              handleMedicalChange('nextDate')
            }
          />

          <FormField
            label="Lugar"
            type="text"
            value={medicalFormData.place}
            placeholder="Ej. Veterinaria Central"
            onChange={
              handleMedicalChange('place')
            }
          />

          <FormField
            label="Detalle"
            type="text"
            value={medicalFormData.description}
            placeholder="Descripción del registro"
            onChange={
              handleMedicalChange('description')
            }
          />

          {formError && (
            <p role="alert">
              {formError}
            </p>
          )}

          <div className="medical-history-page__form-actions">
            <Button
              variant="primary"
              disabled={saving}
              onClick={handleSaveMedicalRecord}
            >
              {saving
                ? 'Guardando…'
                : editingRecordId !== null
                  ? 'Guardar cambios'
                  : 'Guardar registro'}
            </Button>

            <Button
              variant="secondary"
              onClick={handleCloseMedicalForm}
            >
              Cancelar
            </Button>
          </div>

        </section>
      )}

      {/* TARJETAS MEDICAS */}
      {!medicalFormOpen && (
        <section className="medical-history-page__records">

          {loading && (
            <div className="medical-history-page__empty">
              <p>Cargando historial médico…</p>
            </div>
          )}

          {!loading && error && (
            <div className="medical-history-page__empty">
              <h3>No se pudo cargar</h3>
              <p role="alert">{error}</p>
            </div>
          )}

          {!loading &&
            !error &&
            visibleRecords.length === 0 && (
              <div className="medical-history-page__empty">
                <span aria-hidden="true">
                  🩺
                </span>

                <h3>
                  No hay registros en esta categoría
                </h3>

                <p>
                  Puedes agregar el primer registro
                  médico de esta categoría.
                </p>
              </div>
            )}

          {!loading &&
            !error &&
            visibleRecords.map((record) => (
              <div key={record.id} className="resource-record"><MedicalRecordCard
                type={record.type}
                title={record.title}
                date={record.date}
                nextDate={record.nextDate}
                place={record.place}
                description={record.description}
                onEdit={() =>
                  handleOpenEditRecord(record)
                }
              /><div className="resource-actions"><button disabled={saving} onClick={()=>removeRecord(record)}>Eliminar registro</button></div></div>
            ))}

        </section>
      )}

    </main>
  );
}

export default MedicalHistoryPage;
