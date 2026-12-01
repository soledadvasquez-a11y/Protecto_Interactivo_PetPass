# PetPass La Paz · EC4 · Parte 4

## Publicación de PetPass Web en Render


- **Responsable:** Heidy
- **Fecha de trabajo:** 30/11/2026
- **Repositorio:** `soledadvasquez-a11y/Protecto_Interactivo_PetPass`
- **Rama:** `feat/ec4-parte4-web-render`
- **Commit base:** `1c8f4ff` — Merge PR #78
- **API pública:** https://petpass-la-paz-api.onrender.com
- **URL web pública:** https://petpass-la-paz-web.onrender.com/
- **Estado:** Frontend publicado correctamente en Render. Pruebas públicas de perfil y acceso móvil completadas.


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

**Verificaciones posteriores:** el despliegue público, la recarga de la ruta del perfil y el acceso desde datos móviles fueron completados y se documentan en la sección 6.

Quedan pendientes para QA ampliada la revisión exhaustiva de filtros y búsqueda, la validación del proxy local sin `VITE_API_URL` y las operaciones de escritura en un entorno de prueba seguro.


## 5. Correcciones documentales adicionales

Durante esta parte se corrigió en `README.md` una referencia desactualizada que indicaba que la API aún no había sido publicada.

También se añadió un anexo de cierre a `docs/ec4/PARTE2_BACKEND_RENDER.md`, documentando las verificaciones complementarias realizadas por Heidy y la integración de los PR #77 y #78.

Las evidencias originales de Soledad y Daniel se conservaron.


## 6. Despliegue de la web en Render

**Estado: PASA — PUBLICADO.**

El frontend React + Vite de PetPass La Paz fue publicado correctamente mediante Render Static Site.

### 6.1. Configuración utilizada

| Campo | Valor |
|---|---|
| Servicio | Static Site |
| Nombre | `petpass-la-paz-web` |
| Repositorio | `soledadvasquez-a11y/Protecto_Interactivo_PetPass` |
| Rama | `main` |
| Commit desplegado | `f340f33` — Merge PR #79 |
| Root Directory | Raíz del repositorio |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |
| Variable | `VITE_API_URL=https://petpass-la-paz-api.onrender.com` |
| URL pública | https://petpass-la-paz-web.onrender.com/ |

### 6.2. Resultado del despliegue

El proceso de Render finalizó correctamente.

Resultados obtenidos:

- Node.js 24.22.1.
- Instalación de dependencias completada.
- Vite 8.3.4.
- 92 módulos transformados.
- Compilación de producción exitosa.
- Publicación de `dist` completada.
- Mensaje final de Render: `Your site is live`.

Durante la instalación, npm notificó tres vulnerabilidades de severidad moderada. Estas advertencias no impidieron el despliegue y quedan registradas para su evaluación posterior.

### 6.3. Configuración de React Router

Se creó la siguiente regla en Render:

| Source | Destination | Action |
|---|---|---|
| `/*` | `/index.html` | Rewrite |

Esta configuración permite que Render entregue la aplicación React cuando un visitante abre directamente una ruta interna.

### 6.4. Verificación del perfil público

**Resultado: PASA.**

Se probó el perfil público de Toby mediante:

https://petpass-la-paz-web.onrender.com/mascotas/1/perfil-publico

Resultados observados:

- Visualización de la fotografía e información de Toby.
- Solicitud GET a `https://petpass-la-paz-api.onrender.com/api/mascotas/1`.
- Respuesta HTTP 304 por validación de caché.
- Cabecera CORS presente.
- Sin errores visibles en la consola del navegador.

### 6.5. Verificación desde celular con datos móviles

**Resultado: PASA.**

Se desactivó el Wi-Fi del celular y se utilizó la conexión de datos móviles.

Resultados confirmados:

- El enlace directo del perfil público abrió correctamente.
- La fotografía y los datos de Toby se visualizaron.
- El perfil continuó funcionando después de recargar la página.
- No fue necesario conectarse a la red local de desarrollo.

Esta prueba confirma que el perfil público es accesible desde internet.

No se realizó todavía la prueba de lectura de un QR físico ni se validaron las acciones de contacto y alerta. Esas comprobaciones pertenecen a la integración y QA posteriores.

## 7. Limitaciones conocidas

- La API pública es una demostración académica sin autenticación real.
- La base SQLite del servicio gratuito de Render no garantiza persistencia permanente.
- La API puede presentar demoras de arranque después de periodos de inactividad.
- El mapa web conserva su representación SVG; el mapa geográfico con GPS pertenece a la versión móvil.
- El QR de PetPass Mobile requerirá la URL pública definitiva del frontend.


## 8. Cierre de la Parte 4

**Estado final: COMPLETADA.**

La Parte 4 de EC4 cumplió su objetivo principal: publicar PetPass Web en Render y conectar el frontend React + Vite con la API Express pública desarrollada y desplegada en las partes anteriores.

### 8.1. Entregables completados

- Adaptación de 14 llamadas HTTP mediante `apiFetch`.
- Configuración de la variable de entorno `VITE_API_URL`.
- Validación local con ESLint y compilación Vite.
- Pruebas de lectura de mascotas, historial médico, alertas y lugares.
- Documentación técnica de implementación y pruebas.
- Integración del código en `main` mediante PR #79.
- Publicación del frontend como Render Static Site.
- Configuración de Rewrite para las rutas de React Router.
- Verificación del perfil público de Toby desde internet.
- Verificación de acceso y recarga desde celular con datos móviles.

### 8.2. Enlaces de entrega

**Web pública:** https://petpass-la-paz-web.onrender.com/

**API pública:** https://petpass-la-paz-api.onrender.com

**Perfil público de prueba:** https://petpass-la-paz-web.onrender.com/mascotas/1/perfil-publico

**Commit de integración:** `f340f33`

**Pull Request de implementación:** #79

### 8.3. Consideraciones para las siguientes partes

La URL pública de PetPass Web queda disponible para integrarla en la aplicación React Native + Expo durante la Parte 5 de EC4.

La generación y lectura de QR desde la aplicación móvil deberán utilizar y verificar esta URL pública.

Las pruebas completas de acciones nativas, escaneo físico de QR, operaciones de escritura y regresión final se realizarán en las etapas correspondientes, utilizando datos de prueba y un entorno seguro cuando sea necesario.

Quedan como mejoras no bloqueantes la revisión de las advertencias de dependencias npm y las verificaciones ampliadas de filtros y búsqueda.

**Conclusión:** PetPass Web se encuentra publicada y su perfil público fue validado desde una conexión móvil externa. Se da por completada la Parte 4 de EC4, quedando pendiente únicamente la integración de este cierre documental en GitHub.


**