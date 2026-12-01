# PetPass La Paz · EC4 · Parte 4

## Publicación de PetPass Web en Render


- **Responsable:** Heidy
- **Fecha de trabajo:** 30/11/2026
- **Repositorio:** `soledadvasquez-a11y/Protecto_Interactivo_PetPass`
- **Rama:** `feat/ec4-parte4-web-render`
- **Commit base:** `1c8f4ff` — Merge PR #78
- **API pública:** https://petpass-la-paz-api.onrender.com
- **URL web pública:** Pendiente
- **Estado:** Preparación y pruebas locales completadas parcialmente. Despliegue web pendiente.

## 1. Objetivo

Preparar el frontend React + Vite de PetPass La Paz para su publicación como sitio estático en Render, utilizando la API Express publicada durante la Parte 3 de EC4.

La implementación debe mantener la conexión local mediante el proxy de Vite y permitir el consumo de la API HTTPS desde una web pública.

## 2. Implementación realizada

### 2.1. Centralización de llamadas HTTP

Se creó `src/utils/apiFetch.js` para centralizar la dirección base de la API mediante la variable `VITE_API_URL`.

En desarrollo local, si esta variable no está configurada, se conservan las rutas relativas `/api/...`.

En producción, la variable permitirá enviar las solicitudes a `https://petpass-la-paz-api.onrender.com`.

### 2.2. Adaptación de pantallas

Se actualizaron ocho páginas:

| Página | Llamadas |
|---|---:|
| `HomePage.jsx` | 1 |
| `PetsPage.jsx` | 3 |
| `RegisterPetPage.jsx` | 1 |
| `DigitalCardPage.jsx` | 1 |
| `MedicalHistoryPage.jsx` | 2 |
| `AlertsPage.jsx` | 4 |
| `MapPage.jsx` | 1 |
| `PublicPetProfilePage.jsx` | 1 |
| **Total** | **14** |

Se conservaron los endpoints, métodos HTTP, cuerpos de solicitud, validaciones y navegación existentes.

La auditoría de código confirmó 14 llamadas `apiFetch` y ninguna llamada antigua `fetch` dentro de las páginas.

### 2.3. Variables de entorno

Se creó `.env.example` con la variable `VITE_API_URL` vacía como referencia para el proyecto.

Se configuró `.env.local` con la URL HTTPS de Render para realizar pruebas desde la computadora.

Se verificó que `.env.local` está excluido de Git mediante la regla `*.local` de `.gitignore`.

## 3. Pruebas técnicas realizadas

| ID | Verificación | Resultado obtenido | Estado |
|---|---|---|---|
| W4-01 | ESLint | `npm run lint` sin errores | PASA |
| W4-02 | Compilación | Vite 8.3.4, 92 módulos transformados | PASA |
| W4-03 | Archivo compilado | `dist/index.html` existe | PASA |
| W4-04 | Auditoría de llamadas | 14 `apiFetch` y cero `fetch` antiguos en páginas | PASA |
| W4-05 | Integridad de cambios | `git diff --check` sin errores | PASA |
| W4-06 | API pública | `/api/health` devuelve `status: ok` | PASA |
| W4-07 | Datos públicos | GET `/api/mascotas` devuelve seis mascotas de prueba | PASA |

## 4. Pruebas funcionales de lectura

Se inició PetPass Web mediante `npm run dev` en `http://localhost:5173`, utilizando la API HTTPS publicada en Render.

| Pantalla | Evidencia obtenida | Estado |
|---|---|---|
| Mis mascotas | Se visualizaron Toby, Mila, Luna, Simba, Nala y Coco | PASA |
| Conexión de mascotas | Network confirmó GET al dominio público de Render | PASA |
| Perfil público | Se visualizó el perfil de Toby mediante `/mascotas/1/perfil-publico` | PASA |
| Historial médico | GET público respondió HTTP 200 y mostró el historial de Toby | PASA |
| Alertas | Se visualizaron alertas; las peticiones GET respondieron correctamente | PASA |
| Mapa | Se visualizaron lugares y marcadores; la API respondió a las consultas | PASA |

Se observaron respuestas HTTP 200 y 304. Las respuestas 304 correspondieron a validaciones de caché y no representaron errores de conexión.

**Pruebas aún pendientes:** confirmar todos los filtros y búsquedas, verificar la recarga de rutas públicas, probar la web desde datos móviles, validar el proxy local sin variable de producción y realizar el despliegue estático.

No se ejecutaron operaciones públicas de escritura sobre la base de datos compartida.

## 5. Correcciones documentales adicionales

Durante esta parte se corrigió en `README.md` una referencia desactualizada que indicaba que la API aún no había sido publicada.

También se añadió un anexo de cierre a `docs/ec4/PARTE2_BACKEND_RENDER.md`, documentando las verificaciones complementarias realizadas por Heidy y la integración de los PR #77 y #78.

Las evidencias originales de Soledad y Daniel se conservaron.

## 6. Despliegue de la web en Render

**Estado: PENDIENTE.**

Configuración prevista:

| Campo | Valor |
|---|---|
| Servicio | Static Site |
| Repositorio | `soledadvasquez-a11y/Protecto_Interactivo_PetPass` |
| Rama | `main` después de integrar la Parte 4 |
| Root Directory | Raíz del repositorio |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |
| Variable | `VITE_API_URL=https://petpass-la-paz-api.onrender.com` |
| Rewrite SPA | `/*` hacia `/index.html` |
| URL web | Pendiente |

Los resultados efectivos del despliegue se documentarán después de ejecutar y verificar esta configuración.

## 7. Limitaciones conocidas

- La API pública es una demostración académica sin autenticación real.
- La base SQLite del servicio gratuito de Render no garantiza persistencia permanente.
- La API puede presentar demoras de arranque después de periodos de inactividad.
- El mapa web conserva su representación SVG; el mapa geográfico con GPS pertenece a la versión móvil.
- El QR de PetPass Mobile requerirá la URL pública definitiva del frontend.

## 8. Cierre de la Parte 4

**