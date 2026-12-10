# D02 · Arquitectura técnica y decisiones de PetPass La Paz
**Equipo Gatos · IMU-324 · Hito 5 · v1.1.0 · 10/12/2026**

## 1. Vista general
PetPass utiliza dos clientes independientes y una API REST centralizada. La web publicada (React/Vite) y la APK Android (React Native/Expo) no se conectan directamente entre sí ni a SQLite: ambas consultan la misma API Express por HTTPS y reciben JSON. El servidor concentra la validación, las reglas de negocio y la autorización. El perfil público es una ruta web consultable sin sesión a través de UUID; no expone el historial médico ni los datos de contacto sin consentimiento.

![Arquitectura cliente-servidor](diagramas/01_arquitectura.png)

**Lectura del diagrama:** las flechas de doble sentido representan solicitud/respuesta, no transmisión permanente. SQLite está en el servicio de API, no en el Static Site. EAS compila la APK pero no participa en cada petición. Los permisos de sesión y propiedad se aplican a rutas protegidas; alertas de lectura pública admiten autenticación opcional.

## 2. Decisiones técnicas
| Tecnología | Función | Justificación para este proyecto | Compromiso o límite |
|---|---|---|---|
| React + Vite | Interfaz web por componentes | Trasladar el handoff Figma a componentes y generar un sitio estático | No ejecuta lógica privada del servidor |
| React Native + Expo | Cliente Android | Reutilizar conceptos React, acceder a cámara, galería y GPS y compilar con EAS | Requiere permisos nativos y nueva build para cambios de binario |
| Node.js 24 + Express | API REST | Centralizar endpoints, validación y lógica para ambos clientes | Disponibilidad depende del servicio remoto |
| SQLite con node:sqlite | Persistencia relacional | Esquema estructurado, consultas SQL y claves foráneas sin administrar otro servidor en este alcance | El archivo puede desaparecer al recrear el servicio Render gratuito |
| HTTPS + JSON | Contrato común | Separar clientes de servidor y transportar peticiones de forma cifrada en producción | Requiere red; no implica cifrado de base de datos |
| Leaflet / OSM (WebView en Android) | Mapa de lugares | Solución interactiva compatible con el flujo móvil tras dificultades del mapa nativo en Expo Go | Depende de red/servicios cartográficos; no rastreo permanente |
| Render + EAS | Publicación | Web y API accesibles en internet; APK instalable sin Metro | Arranque en frío y almacenamiento efímero; no disponibilidad garantizada |

Las justificaciones son una síntesis técnica del diseño y las decisiones registradas, no una comparación experimental de frameworks.

## 3. Modelo físico simplificado
![Tablas y relaciones](diagramas/02_modelo_datos.png)

| Tabla | Clave y relación | Función |
|---|---|---|
| users | id PK; email UNIQUE | Cuenta de tutor, hash de contraseña y preferencias shareName/sharePhone (por defecto 0) |
| sessions | tokenHash PK, userId FK NOT NULL → users; ON DELETE CASCADE | Sesión revocable con expiración |
| pets | id PK; ownerId FK nullable → users; índice UNIQUE publicId | Identidad, datos y estado de mascota; UUID público |
| medical_records | id PK; petId FK NOT NULL → pets; ON DELETE CASCADE | Vacunas, desparasitación y consultas |
| alerts | id PK; authorId FK nullable → users; petId FK nullable → pets ON DELETE SET NULL | Reportes de pérdida, adopción y emergencia |
| places | id PK, sin FK a usuarios | Lugares, categoría, coordenadas, indicador verified |
| ecm_migrations | name PK | Marcadores de inicialización/migración |

`ownerId`, `authorId` y `publicId` se añaden por migración; no se declaran NOT NULL en la base física. No confundir la obligación de autenticar nuevos recursos en la API con una restricción NOT NULL de SQLite. La API asigna propietario/autor y controla acceso; el perfil público hace JOIN con users. `PRAGMA foreign_keys = ON` activa integridad. El diagrama muestra campos seleccionados, no el DDL completo. Ver `backend/src/db.js`.

## 4. Contrato REST (25 combinaciones método/ruta)
Base: `https://petpass-la-paz-api.onrender.com`. Las rutas privadas llevan `Authorization: Bearer <token>`; el cuerpo de escritura es JSON. `:id`, `:petId`, `:publicId` son parámetros, no valores literales.

| Método | Ruta | Acceso / finalidad |
|---|---|---|
| GET | /api/health | Público; estado de API |
| POST | /api/auth/register | Público; registro tutor |
| POST | /api/auth/login | Público; sesión |
| GET | /api/auth/me | Privado; usuario actual |
| PUT | /api/auth/me | Privado; editar cuenta y privacidad |
| PUT | /api/auth/password | Privado; cambiar contraseña |
| POST | /api/auth/logout | Privado; revocar sesión actual |
| GET | /api/mascotas | Privado; listado propio |
| POST | /api/mascotas | Privado; crear mascota |
| GET | /api/mascotas/:id | Privado; detalle propio |
| PUT | /api/mascotas/:id | Privado; editar propia |
| DELETE | /api/mascotas/:id | Privado; eliminar propia |
| GET | /api/mascotas/:petId/historial | Privado; historial de mascota propia |
| POST | /api/mascotas/:petId/historial | Privado; crear registro |
| GET | /api/historial/:id | Privado; detalle autorizado |
| PUT | /api/historial/:id | Privado; editar autorizado |
| DELETE | /api/historial/:id | Privado; eliminar autorizado |
| GET | /api/alertas | Público; sesión opcional para permisos |
| POST | /api/alertas | Privado; crear alerta |
| GET | /api/alertas/:id | Público; sesión opcional |
| PUT | /api/alertas/:id | Privado; autor de alerta |
| DELETE | /api/alertas/:id | Privado; autor de alerta |
| GET | /api/lugares | Público; catálogo |
| GET | /api/lugares/:id | Público; detalle |
| GET | /api/publico/mascotas/:publicId | Público; perfil por UUID y consentimiento |

Códigos ilustrativos confirmados por implementación y QA: 200 lectura/edición correcta, 201 creación, 204 eliminación o logout, 400 datos/JSON inválido, 401 sin sesión válida, 404 ruta/recurso inexistente o no accesible, 500 error interno. No todos los códigos se aplican a todas las rutas. El servidor habilita CORS y `Cache-Control: no-store` en `/api`.

## 5. Autenticación, autorización y privacidad
![Autenticación y autorización](diagramas/03_autenticacion.png)

1. Registro/login validan datos. Contraseñas entre 8 y 128 caracteres; hash scrypt con salt aleatorio, comparación segura. No se devuelve el hash.
2. La API crea token opaco de 32 bytes aleatorios representado en hex; almacena SHA-256 del token en `sessions`, con vencimiento a los siete días. No es JWT.
3. Web guarda token en `sessionStorage`; Android en Expo SecureStore. Cada petición protegida presenta Bearer; `requireAuth` busca una sesión no vencida y añade el usuario autenticado a la solicitud.
4. Controladores comprueban propiedad/autoría; conocer un ID numérico no concede acceso. Logout invalida la sesión; cambio de contraseña revoca sesiones y requiere reingreso.
5. Perfil público por UUID: entrega datos seleccionados de mascota; nombre y teléfono del tutor solo si autorizados (teléfono además debe cumplir formato). El QR contiene el enlace público, no credenciales. GPS y envío de ubicación son acciones voluntarias, no rastreo continuo.

El diagrama muestra el flujo exitoso de login y las bifurcaciones de autorización posteriores; credenciales inválidas también se rechazan. No se afirma auditoría de seguridad exhaustiva, cifrado de SQLite, MFA ni recuperación por correo. CORS no sustituye autenticación.

## 6. Flujo funcional para explicar la integración
```mermaid
sequenceDiagram
    actor T as Tutor
    participant M as APK Android
    participant A as API Express
    participant D as SQLite
    participant W as Web React
    T->>M: Crear mascota con sesión
    M->>A: POST /api/mascotas + Bearer
    A->>A: Validar sesión y datos
    A->>D: INSERT con ownerId y publicId
    D-->>A: Recurso guardado
    A-->>M: 201 + JSON
    T->>W: Abrir/actualizar Mis Mascotas con misma cuenta
    W->>A: GET /api/mascotas + Bearer
    A->>D: SELECT por ownerId
    A-->>W: 200 + lista JSON
    W->>A: PUT /api/mascotas/:id + Bearer
    A->>D: UPDATE autorizado
    A-->>W: 200 + recurso actualizado
    M->>A: Nueva consulta GET
    A-->>M: Datos actualizados
```
No es sincronización por WebSocket; el dato se refleja al volver a consultar. Para una alerta de pérdida asociada, `alerts.controller.js` usa transacción y `syncLost` para mantener coherencia con `pets.status`; resolver/eliminar una alerta no debe ignorar otras alertas activas.

## 7. Publicación
![Flujo de publicación](diagramas/04_despliegue.png)

- Web: https://petpass-la-paz-web.onrender.com (Render Static Site, Vite).
- API: https://petpass-la-paz-api.onrender.com (Render, Node 24, `PORT` de entorno; health `/api/health`).
- APK: [Release Android v1.1.0](https://github.com/heycamQC/petpass-movil/releases/tag/v1.1.0), EAS preview `ed2aa827-a97f-4f01-9c6f-5616110582e4`, package `com.petpasslapaz.movil`, versionCode 2, Expo SDK 58.
- Variables públicas de configuración: `VITE_API_URL`, `VITE_WEB_URL`, `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_WEB_URL`. No son secretos; apuntan a los servicios publicados en producción.
- En desarrollo, localhost del PC no equivale al localhost del celular; se usa IPv4 LAN y red accesible. En la defensa no se depende de servidor local.

## 8. Ubicación del código y evidencia
| Tema | Archivo (repositorio Web salvo indicación) |
|---|---|
| Montaje, CORS, errores | `backend/src/server.js` |
| Esquema | `backend/src/db.js` |
| Contraseña y sesión | `backend/src/utils/password.js`, `backend/src/utils/session.js` |
| Control de acceso | `backend/src/middleware/requireAuth.js`, `backend/src/utils/resources.js`, controladores |
| Rutas | `backend/src/routes/` |
| Cliente web | `src/utils/apiFetch.js`, `src/auth/` |
| QR / PDF web | `src/pages/DigitalCardPage.jsx`, `src/pages/PublicPetProfilePage.jsx` |
| Cliente móvil | `src/utils/apiClient.js`, `src/auth/AuthProvider.js` (móvil) |
| QR / PNG móvil | `src/screens/DigitalCardScreen.js`, `src/screens/QRScannerScreen.js` (móvil) |

Fuentes verificadas en snapshots finales: [arquitectura ECM](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/docs/ecm/ARQUITECTURA_ECM.md), [README](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/README.md), [PRUEBAS.md](https://github.com/soledadvasquez-a11y/Protecto_Interactivo_PetPass/blob/main/PRUEBAS.md), [móvil](https://github.com/heycamQC/petpass-movil). SHA de producto Web/API `8b6b69eea2c55aacb67a5a7894d5fba33cbd5b8f`; Android `20004e97b88f79c64c0d009b62a16882d5e6b28c`. Diagramas reconstruidos a partir del código y documentación, no capturas de infraestructura. No se hizo una nueva prueba de producción para este documento.
