import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import FormField from '../components/FormField/FormField.jsx';
import Button from '../components/Button/Button.jsx';
import DecorativeConfetti from '../components/decorative/DecorativeConfetti.jsx';
import { apiFetch } from '../utils/apiFetch.js';
import './RegisterPetPage.css';
import ResourcePhoto from '../components/ResourcePhoto.jsx';
import { speciesOptions } from '../utils/resourceUi.js';

const EMPTY_FORM = {
  name: '',
  species: '',
  breed: '',
  age: '',
};

function RegisterPetPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(
    EMPTY_FORM
  );

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [photo,setPhoto]=useState(null);
  const [photoBusy,setPhotoBusy]=useState(false);

  const handleChange = (field) => (event) => {
    setFormData((current) => ({
      ...current,
      [field]: event.target.value,
    }));

    setError('');
  };

  const handleSavePet = async () => {
    if(saving||photoBusy)return;
    if (
      !formData.name.trim() ||
      !formData.species.trim()
    ) {
      setError(
        'Ingresa al menos el nombre y la especie.'
      );
      return;
    }

    setSaving(true);
    setError('');

    try {
      const response = await apiFetch(
        '/api/mascotas',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            name: formData.name.trim(),
            species: formData.species.trim(),
            breed: formData.breed.trim(),
            age: formData.age.trim(),
            photo,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.error ||
            'No se pudo registrar la mascota.'
        );
        return;
      }

      setFormData(EMPTY_FORM);

      navigate('/mascotas');
    } catch {
      setError(
        'No se pudo conectar con la API. ¿Está encendida?'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="register-pet-page">
      <DecorativeConfetti />

      <section className="register-pet-page__content">
        <button
          type="button"
          className="register-pet-page__back"
          onClick={() => navigate(-1)}
        >
          ← Volver
        </button>

        <header className="register-pet-page__heading">
          <h1>Registra tu mascota</h1>

          <p>
            Completa su información para crear su
            identidad digital en PetPass.
          </p>
        </header>

        <ResourcePhoto value={photo} onChange={setPhoto} disabled={saving} onBusy={setPhotoBusy}/>

        <div className="register-pet-page__form">
          <FormField
            label="Nombre"
            type="text"
            value={formData.name}
            placeholder="Nombre de tu mascota"
            onChange={handleChange('name')}
          />

          <FormField
            label="Especie"
            type="select" options={speciesOptions}
            value={formData.species}
            placeholder="Ej. Perro"
            onChange={handleChange('species')}
          />

          <FormField
            label="Raza"
            type="text"
            value={formData.breed}
            placeholder="Ej. Pug"
            onChange={handleChange('breed')}
          />

          <FormField
            label="Edad"
            type="text"
            value={formData.age}
            placeholder="Ej. 5 años"
            onChange={handleChange('age')}
          />

          {error && (
            <p
              className="register-pet-page__error"
              role="alert"
            >
              {error}
            </p>
          )}

          <Button
            variant="primary"
            disabled={saving||photoBusy}
            onClick={handleSavePet}
          >
            {saving
              ? 'Guardando…'
              : 'Guardar mascota'}
          </Button>
        </div>
      </section>
    </main>
  );
}

export default RegisterPetPage;