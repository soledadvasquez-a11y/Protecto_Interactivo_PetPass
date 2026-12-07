# ECM — Parte 1: Backend y autenticación

**Proyecto:** PetPass La Paz · IMU-324
**Responsable:** Heidy
**Fecha de verificación local:** 5 de diciembre de 2026
**Repositorio:** `soledadvasquez-a11y/Protecto_Interactivo_PetPass`
**Rama:** `feat/ecm-backend-auth`
**Base de integración:** `integration/ecm` (`09b05ac` al iniciar el trabajo)
**Estado:** implementación y QA local aprobados; publicación, revisión e integración grupal pendientes al redactar este documento.

## 1. Objetivo y alcance

Implementar autenticación real y persistencia de cuentas de tutores mediante Express, Node.js y SQLite, con un contrato HTTP común para PetPass Web y PetPass Móvil. Preparar la propiedad de recursos para la Parte 4 sin exponer los recursos antiguos durante esta etapa.

La Parte 1 incorpora registro, login, consulta y edición de cuenta, cambio de contraseña, logout, sesiones revocables, migraciones, datos de demostración opcionales y pruebas HTTP. No incluye recuperación por correo, autorización definitiva sobre mascotas/historial/alertas, publicación en Render ni integración de interfaces web/móvil.

## 2. Archivos de implementación

Rutas relativas a la raíz del repositorio:

| Archivo | Acción | Responsabilidad |
|---|---|---|
| `backend/src/utils/password.js` | Nuevo | Validación de claves, scrypt con salt aleatorio y comparación temporalmente segura |
| `backend/src/db.js` | Modificado | Esquema SQLite, migraciones, claves foráneas, índices, semillas y marcadores |
| `backend/src/utils/session.js` | Nuevo | Emisión de tokens, SHA-256, caducidad y serialización del perfil |
| `backend/src/middleware/requireAuth.js` | Nuevo | Identificación de la sesión mediante Bearer token |
| `backend/src/middleware/authRateLimit.js` | Nuevo | Límite básico de solicitudes de autenticación en memoria |
| `backend/src/controllers/auth.controller.js` | Nuevo | Operaciones de cuenta, validaciones y revocación de sesiones |
| `backend/src/routes/auth.routes.js` | Nuevo | Rutas y middleware de autenticación |
| `backend/src/server.js` | Modificado | Integración Express, protección temporal de recursos y respuestas de error |
| `backend/scripts/qa-auth.mjs` | Nuevo | QA HTTP principal repetible |
| `docs/ecm/PARTE1_BACKEND_AUTH.md` | Nuevo | Documentación de entrega |

No se añadieron dependencias npm a esta implementación. Entorno comprobado: Node.js v24.20.0, npm 12.2.0, Express y CORS existentes. `npm ci` reportó 67 paquetes instalados y 0 vulnerabilidades en el momento de la instalación.

## 3. Ejecución local

Desde la raíz del repositorio en PowerShell:

```powershell
Set-Location backend
npm ci
$env:PORT = '3000'
$env:DB_PATH = Join-Path (Get-Location).Path 'petpass-ecm-test.db'
$env:DEMO_SEED = '0'
npm run dev
```

La API escucha en `http://localhost:3000`. Desde otra terminal, `Invoke-RestMethod http://localhost:3000/api/health` debe devolver `status: ok`.

La base por defecto si no se define `DB_PATH` es `petpass-ecm.db`, relativa al directorio de ejecución. Usar una base ECM separada, no la base original `petpass.db`. Las variables de entorno son específicas de cada terminal. Una base nueva con `DEMO_SEED=0` inicia sin cuentas ni mascotas, pero carga los lugares existentes. Una base previamente utilizada conserva sus registros.

Para integración móvil: en un teléfono físico, `localhost` se refiere al propio teléfono; utilizar la IPv4 LAN de la computadora que ejecuta la API, en la misma red y con acceso autorizado al puerto. En el emulador Android estándar de Android Studio suele utilizarse `10.0.2.2:3000`. No se ha verificado aún la conectividad de los clientes. No exponer este servidor HTTP a Internet ni enviar credenciales reales sin HTTPS.

## 4. Contrato HTTP

URL local de referencia: `http://localhost:3000/api`.

| Método | Ruta relativa a `/api` | Autenticación | Éxito |
|---|---|---|---|
| POST | `/auth/register` | No | 201, `{ user, token, expiresAt }` |
| POST | `/auth/login` | No | 200, `{ user, token, expiresAt }` |
| GET | `/auth/me` | Bearer | 200, objeto usuario directo |
| PUT | `/auth/me` | Bearer | 200, objeto usuario actualizado directo |
| PUT | `/auth/password` | Bearer | 204, sin cuerpo |
| POST | `/auth/logout` | Bearer | 204, sin cuerpo |
| GET | `/health` | No | 200, `{ "status": "ok" }` |
| GET | `/lugares` | No | 200, lista de lugares |

Las solicitudes con cuerpo deben usar `Content-Type: application/json`. Las rutas autenticadas requieren `Authorization: Bearer <token>`. El cliente no debe intentar leer JSON de una respuesta 204. Los errores manejados por la API tienen formato `{ "error": "mensaje" }`.

### Registro

Campos obligatorios: `name`, `email`, `phone`, `password`. Opcionales: `zone`, `emergencyContact`. Los consentimientos `shareName` y `sharePhone` empiezan en `false` incluso si el cliente intenta enviarlos activados.

```json
{
  "name": "Tutor de ejemplo",
  "email": "tutor@example.test",
  "phone": "+59100000000",
  "password": "ClaveFicticia123",
  "zone": "Centro",
  "emergencyContact": ""
}
```

### Login

Recibe `email` y `password`. Registro y login devuelven una respuesta de esta forma (valores ilustrativos):

```json
{
  "user": {
    "id": 1,
    "name": "Tutor de ejemplo",
    "email": "tutor@example.test",
    "phone": "+59100000000",
    "zone": "Centro",
    "emergencyContact": "",
    "sharePhone": false,
    "shareName": false
  },
  "token": "TOKEN_HEXADECIMAL_DE_64_CARACTERES",
  "expiresAt": "2026-12-12T00:00:00.000Z"
}
```

`expiresAt` es una fecha ISO en UTC. No se devuelve `passwordHash` ni la contraseña. El token original se entrega al cliente; SQLite almacena únicamente su hash.

### Mi Cuenta

`GET /auth/me` devuelve directamente el objeto `user`, sin envoltorio. `PUT /auth/me` admite cambios parciales de `name`, `phone`, `zone`, `emergencyContact`, `sharePhone` y `shareName`. El correo no se puede cambiar en ECM. El ID enviado por un cliente no determina la cuenta a editar: se usa el usuario identificado por el middleware.

Nombre obligatorio de hasta 100 caracteres; zona hasta 100 caracteres. El correo se normaliza a minúsculas y se recortan espacios. La contraseña admite 8–128 caracteres según la validación JavaScript. El teléfono admite 7–15 dígitos con `+` opcional; para activar `sharePhone` debe tener prefijo `+` en formato internacional. El contacto de emergencia es opcional y, si se proporciona, debe ser un teléfono válido. Los consentimientos se devuelven como booleanos; el controlador admite booleanos y los valores numéricos 0/1 en la edición.

### Cambio de contraseña y logout

`PUT /auth/password` recibe `currentPassword` y `newPassword`. Valida la clave actual, exige una nueva diferente y revoca todas las sesiones de ese tutor. Ante 204, el cliente debe limpiar su sesión y volver al login. `POST /auth/logout` revoca solo el token de la solicitud; el cliente debe eliminarlo de su almacenamiento local.

### Errores y disponibilidad temporal

- 400: validación incorrecta, JSON malformado, cambio de correo no permitido o contraseña actual incorrecta.
- 401: credenciales incorrectas, token ausente, inválido, vencido o revocado.
- 409: correo duplicado.
- 429: límite de solicitudes de autenticación.
- 404: ruta inexistente; 413: cuerpo demasiado grande según el manejador implementado (no probado explícitamente en el QA reportado); 500: error interno.
- 503: `/api/mascotas`, `/api/historial` y `/api/alertas`, incluyendo rutas anidadas de mascotas, están bloqueadas temporalmente. Este bloqueo no se debe retirar hasta implementar y verificar la autorización por propietario en Parte 4. `/api/lugares` permanece disponible.

## 5. Diseño de seguridad y persistencia

- Contraseñas: scrypt mediante `node:crypto`, salt aleatorio de 16 bytes, resultado de 64 bytes, comparación mediante `timingSafeEqual`. No se almacenan claves en texto plano.
- Sesiones: tokens opacos de 32 bytes aleatorios representados por 64 caracteres hexadecimales. Hash SHA-256 en la tabla `sessions`, expiración de siete días y revocación en SQLite. La emisión de sesiones limpia las vencidas.
- Límite básico: 12 solicitudes por correo y 60 por IP en una ventana de 15 minutos. Se aplica a registro/login y cambio de contraseña (este último normalmente usa solo el límite IP porque no requiere correo). Contadores en memoria, no distribuidos y reiniciables. Se verificó el límite por correo; el umbral IP no se verificó de forma específica mediante HTTP.
- Privacidad: consentimientos iniciales forzados a `false` en registro; activación voluntaria mediante edición de cuenta. La exposición pública efectiva de datos se implementará en Parte 4.
- SQLite: claves foráneas activas y migración transaccional; `users`, `sessions`, `ecm_migrations`; `pets.ownerId`, `pets.publicId`, `alerts.authorId`. Los datos antiguos se mantienen sin asignar un propietario/autor arbitrario. UUID únicos para mascotas antiguas. Índices para sesiones, propietarios, autores e identificadores públicos.

## 6. QA local ejecutado

Resultados obtenidos de las salidas de terminal de la responsable; no equivalen a una auditoría independiente de producción.

| Bloque | Resultado | Evidencia |
|---|---|---|
| Funciones de contraseña | 7/7 | Hash, clave válida/incorrecta, salt aleatorio y rechazo de hash malformado |
| Sesiones y middleware | 12/12 | Hash de token, acceso, expiración y límite por correo |
| Controlador | 26/26 | Registro, cuenta, contraseña, independencia de usuarios, logout, integridad SQLite |
| HTTP inicial | 7/7 | Health, lugares (13), autenticación sin token, bloqueos 503 y ruta 404 |
| QA HTTP principal | 28/28 | `backend/scripts/qa-auth.mjs` |
| Persistencia | Aprobado | Mismo usuario y token después de reiniciar Express; logout 204 y posterior 401 |
| Primera migración EC4 | 8/8 | 46 registros, 11 UUID, sin asignaciones arbitrarias ni violaciones FK |
| Idempotencia y contenido | 8/8 | UUID estables y comparación exacta de columnas originales de las cuatro tablas |
| Inicialización demo | 12/12 | Tutor ficticio, propiedad, claves y datos semilla |
| Reinicialización demo | 7/7 | Los registros eliminados no reaparecen |
| QA complementario de seguridad | 19/19 | HTTP real en puerto 3001, SQLite en memoria |
| Regresión posterior al ajuste de consentimientos | 28/28 | Segunda ejecución del mismo `qa-auth.mjs` en puerto 3000 |

Las pruebas por bloque pueden solaparse; no constituyen requisitos únicos ni garantizan seguridad completa. Los scripts independientes/complementarios fueron ejecutados desde PowerShell; el QA HTTP principal es el script persistido en el repositorio.

### Repetir el QA principal

Con el servidor local de pruebas funcionando, en otra terminal dentro de `backend`:

```powershell
$env:QA_API_URL = 'http://localhost:3000'
node --check scripts/qa-auth.mjs
node scripts/qa-auth.mjs
```

Salida observada en las dos ejecuciones:

```text
QA auth: 28 respuestas HTTP verificadas; aserciones de datos correctas.
```

El script usa correos ficticios únicos y crea dos usuarios por ejecución; termina cerrando sus sesiones. No ejecutarlo contra una base con datos reales. El QA principal incluye expectativas de bloqueo temporal 503 propias de Parte 1; habrá que actualizarlas en Parte 4 cuando se habiliten los recursos protegidos.

### Migración de EC4

Se trabajó sobre `petpass-ecm-migration-test.db`, copia de `petpass.db`.

| Tabla | Antes | Después |
|---|---:|---:|
| pets | 11 | 11 |
| medical_records | 15 | 15 |
| alerts | 7 | 7 |
| places | 13 | 13 |
| Total de registros originales | 46 | 46 |

Se verificaron los 11 UUID únicos, `ownerId`/`authorId` nulos para datos antiguos, ausencia de cuentas y sesiones ficticias, y cero violaciones de claves foráneas. Una segunda inicialización conservó los UUID y el contenido de las columnas originales de las cuatro tablas.

SHA-256 de `petpass.db` antes y después de la primera migración:

```text
2142B040570D7DBBA4AAFCCFAFFE9AC62E1106D31D5EEFDBBCE096A27F421F5F
```

### Semillas opcionales

Para crear una base nueva de demostración independiente, definir `DEMO_SEED=1`, `DEMO_EMAIL` con dominio `@example.test`, `DEMO_PASSWORD` ficticia de 8–128 caracteres y un `DB_PATH` nuevo. No activar sobre bases con datos reales. Los marcadores impiden volver a sembrar registros en una base ya inicializada, incluso si los registros se eliminan.

| Tabla | Inicialización demo | Después de eliminar recursos y reinicializar |
|---|---:|---:|
| users | 1 | 1 |
| sessions | 0 | 0 |
| pets | 6 | 0 |
| medical_records | 13 | 0 |
| alerts | 6 | 0 |
| places | 13 | 13 |
| ecm_migrations | 2 | 2 |

Para la demostración posterior se debe crear otra base nueva si se desean los datos de ejemplo, pues la base utilizada para esta prueba quedó intencionalmente sin mascotas, historial ni alertas.

### QA complementario

Se utilizaron puerto 3001 y `DB_PATH=:memory:`. Se verificaron correo, nombre y teléfono inválidos, contraseña demasiado larga, JSON inválido, consentimientos iniciales desactivados aun cuando el cliente envía `true`, validación del consentimiento y del formato internacional, edición de la cuenta autenticada aunque se envíe otro ID, token malformado, acceso sin sesión, bloqueo temporal del historial y logout. Los primeros 12 intentos de login con un correo ficticio se procesaron con 401 y el intento 13 devolvió 429. Tras ajustar el registro para forzar los consentimientos a `false`, las 28 pruebas principales volvieron a pasar.

## 7. Limitaciones y pendientes

- Recuperación por correo no implementada: requiere proveedor de correo y diseño de tokens de recuperación.
- La propiedad y exposición pública de recursos no están terminadas; el bloqueo 503 sigue siendo obligatorio hasta Parte 4.
- Pruebas locales, sin validación de web, móvil ni APK contra esta rama. Integración I-01 pendiente.
- Persistencia comprobada en SQLite local tras reiniciar Express, no en alojamiento con almacenamiento efímero. Antes de desplegar, definir almacenamiento persistente y respaldos.
- CORS abierto y HTTP local para desarrollo. Para producción revisar HTTPS, orígenes autorizados, configuración de proxies, tamaño de cuerpos (incluidas futuras imágenes), almacenamiento seguro de tokens en los clientes y controles de abuso. El límite en memoria no es distribuido; el límite por correo puede bloquear temporalmente a un usuario legítimo. El hash scrypt síncrono requiere evaluar impacto y parámetros para producción.
- No se ha realizado auditoría de seguridad integral ni pruebas de carga. No publicar credenciales reales, tokens ni archivos SQLite en Git.

## 8. Entrega e integración

La rama de trabajo es `feat/ecm-backend-auth`. Se verificó que `git diff --check` no reportó errores y que las cuatro bases locales están excluidas de Git. La comprobación anterior a preparar el commit se reportó sobre nueve archivos de código; este documento es el décimo archivo previsto.

Flujo acordado: publicar la rama, comunicar su SHA a Soledad y Daniel y abrir un PR con base `integration/ecm` y compare `feat/ecm-backend-auth`. Soledad revisa Parte 1. Integrar en el orden P1 backend → P2 web → P3 móvil, seguido de I-01. Daniel trabaja en el repositorio móvil independiente; la conexión debe apuntar a la API ECM local durante las pruebas. No fusionar directamente a `main` ni desplegar el primer bloque. EC4 debe permanecer estable hasta la integración final autorizada.

La publicación, revisión y merge no se consideran completados con este documento; deben verificarse mediante los resultados de Git/GitHub.
